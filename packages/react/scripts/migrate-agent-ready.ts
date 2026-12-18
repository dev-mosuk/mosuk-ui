/**
 * Soft-migrate kit features toward agent-ready DoD:
 * - lift .partials/* to feature root
 * - rename kebab folder → PascalCase (via temp; case-insensitive FS safe)
 * - add kebab.ts deprecated shim
 * - ensure docs/overview.md + demo/main.md
 * - rewrite @/…/{kebab}/.partials/ → @/…/{Pascal}/
 *
 * Usage:
 *   node --loader ts-node/esm scripts/migrate-agent-ready.ts components button Button
 *   node --loader ts-node/esm scripts/migrate-agent-ready.ts --batch components
 */
import { promises as fs } from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const KINDS = [
  'components',
  'blocks',
  'hooks',
  'providers',
  'services',
  'layout',
] as const;

type Kind = (typeof KINDS)[number];

async function exists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

function toPascalCase(kebab: string): string {
  return kebab
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function exportNameFromFeature(feature: string): string {
  return feature;
}

async function walkFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  if (!(await exists(dir))) return out;
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      out.push(...(await walkFiles(full)));
    } else {
      out.push(full);
    }
  }
  return out;
}

async function rewriteFileImports(
  filePath: string,
  kind: string,
  kebab: string,
  feature: string,
): Promise<void> {
  const text = await fs.readFile(filePath, 'utf8');
  const patterns: Array<[RegExp, string]> = [
    [
      new RegExp(`@/${kind}/${kebab}/\\.partials/`, 'g'),
      `@/${kind}/${feature}/`,
    ],
    [new RegExp(`@/${kind}/${kebab}/`, 'g'), `@/${kind}/${feature}/`],
    [
      new RegExp(`@mosuk/ui/${kind}/${kebab}(?=['"/])`, 'g'),
      `@mosuk/ui/${kind}/${feature}`,
    ],
  ];

  let next = text;
  for (const [re, replacement] of patterns) {
    next = next.replace(re, replacement);
  }
  if (next !== text) {
    await fs.writeFile(filePath, next, 'utf8');
  }
}

async function liftPartials(featureDir: string): Promise<void> {
  const partials = path.join(featureDir, '.partials');
  if (!(await exists(partials))) return;

  const entries = await fs.readdir(partials, { withFileTypes: true });
  for (const entry of entries) {
    const from = path.join(partials, entry.name);
    const to = path.join(featureDir, entry.name);
    if (await exists(to)) {
      // merge: move children if both dirs
      if (entry.isDirectory()) {
        const children = await fs.readdir(from);
        await fs.mkdir(to, { recursive: true });
        for (const child of children) {
          const childFrom = path.join(from, child);
          const childTo = path.join(to, child);
          if (!(await exists(childTo))) {
            await fs.rename(childFrom, childTo);
          }
        }
      }
      continue;
    }
    await fs.rename(from, to);
  }

  // remove empty .partials tree
  async function rmEmpty(dir: string): Promise<void> {
    if (!(await exists(dir))) return;
    const left = await fs.readdir(dir);
    for (const name of left) {
      const full = path.join(dir, name);
      const st = await fs.stat(full);
      if (st.isDirectory()) await rmEmpty(full);
    }
    const after = await fs.readdir(dir);
    if (!after.length) await fs.rmdir(dir);
    else await fs.rm(dir, { recursive: true, force: true });
  }
  await rmEmpty(partials);
}

async function ensureDocsDemo(
  featureDir: string,
  kind: Kind,
  feature: string,
  kebab: string,
): Promise<void> {
  const docsDir = path.join(featureDir, 'docs');
  const demoDir = path.join(featureDir, 'demo');
  await fs.mkdir(docsDir, { recursive: true });
  await fs.mkdir(demoDir, { recursive: true });

  const overviewPath = path.join(docsDir, 'overview.md');
  if (!(await exists(overviewPath))) {
    const exportName = exportNameFromFeature(feature);
    const body = `# ${feature}

Import: \`@mosuk/ui/${kind}/${feature}\`

\`\`\`tsx
import { ${exportName} } from '@mosuk/ui/${kind}/${feature}';
\`\`\`

Legacy (deprecated): \`@mosuk/ui/${kind}/${kebab}\` — same API, prefer PascalCase path.

## Usage

\`\`\`tsx
import { ${exportName} } from '@mosuk/ui/${kind}/${feature}';

export default function Example() {
  return <${exportName} />;
}
\`\`\`

## Props (public)

| Prop | Notes |
| --- | --- |
| \`className\` | last |
`;
    await fs.writeFile(overviewPath, body, 'utf8');
  }

  const demoPath = path.join(demoDir, 'main.md');
  if (!(await exists(demoPath))) {
    const exportName = exportNameFromFeature(feature);
    const body = `\`\`\`tsx
'use client';

import { ${exportName} } from '@mosuk/ui/${kind}/${feature}';

export default function Example() {
  return <${exportName} />;
}
\`\`\`
`;
    await fs.writeFile(demoPath, body, 'utf8');
  }
}

async function writeShim(
  kindDir: string,
  kebab: string,
  feature: string,
): Promise<void> {
  if (kebab === feature) return;
  // Single-segment kebab (button) collides with Button/ on case-insensitive FS.
  // Legacy path is added in package exports (copy-dist-assets). Only write
  // hyphenated file shims (hero-sheet.ts, list-box.ts).
  if (!kebab.includes('-')) return;

  const shimPath = path.join(kindDir, `${kebab}.ts`);
  if (await exists(shimPath)) return;
  const kind = path.basename(kindDir);
  await fs.writeFile(
    shimPath,
    `/**
 * @deprecated Use \`@mosuk/ui/${kind}/${feature}\` instead.
 * Legacy kebab subpath kept for backwards compatibility.
 */
export * from './${feature}/index.js';
`,
    'utf8',
  );
}

async function renameFolderCaseSafe(
  parent: string,
  fromName: string,
  toName: string,
): Promise<string> {
  if (fromName === toName) return path.join(parent, toName);
  const from = path.join(parent, fromName);
  const to = path.join(parent, toName);
  if (!(await exists(from))) {
    throw new Error(`Missing feature dir: ${from}`);
  }
  if (fromName.toLowerCase() === toName.toLowerCase()) {
    const tmp = path.join(parent, `${fromName}__migrate_tmp`);
    await fs.rename(from, tmp);
    await fs.rename(tmp, to);
  } else if (!(await exists(to))) {
    await fs.rename(from, to);
  }
  return to;
}

async function migrateOne(
  root: string,
  kind: Kind,
  kebab: string,
  feature = toPascalCase(kebab),
): Promise<void> {
  const kindDir = path.join(root, 'src', kind);
  let featureDir = path.join(kindDir, kebab);

  // already Pascal?
  if (!(await exists(featureDir)) && (await exists(path.join(kindDir, feature)))) {
    featureDir = path.join(kindDir, feature);
  }

  if (!(await exists(featureDir))) {
    console.warn(`skip missing ${kind}/${kebab}`);
    return;
  }

  const currentName = path.basename(featureDir);
  await liftPartials(featureDir);

  if (currentName !== feature) {
    featureDir = await renameFolderCaseSafe(kindDir, currentName, feature);
  }

  await ensureDocsDemo(featureDir, kind, feature, kebab);
  await writeShim(kindDir, kebab, feature);

  // rewrite imports inside feature + whole src for this path
  const srcRoot = path.join(root, 'src');
  const files = await walkFiles(srcRoot);
  for (const file of files) {
    if (!/\.(ts|tsx|css|md)$/.test(file)) continue;
    await rewriteFileImports(file, kind, kebab, feature);
  }

  console.log(`ok ${kind}/${feature} (shim ${kebab})`);
}

async function listKebabFeatures(
  root: string,
  kind: Kind,
): Promise<string[]> {
  const kindDir = path.join(root, 'src', kind);
  if (!(await exists(kindDir))) return [];
  const entries = await fs.readdir(kindDir);
  const out: string[] = [];
  for (const name of entries) {
    if (name.endsWith('.ts') || name.endsWith('.tsx')) continue;
    const full = path.join(kindDir, name);
    const st = await fs.stat(full).catch(() => null);
    if (!st?.isDirectory()) continue;
    if (!/^[A-Z]/.test(name) || (await exists(path.join(full, '.partials')))) {
      // migrate kebab OR pascal-with-partials
      out.push(name);
    } else if (!(await exists(path.join(full, 'docs')))) {
      out.push(name);
    }
  }
  return out.sort();
}

async function main() {
  const root = process.cwd();
  const args = process.argv.slice(2);

  if (args[0] === '--batch') {
    const kind = args[1] as Kind;
    if (!KINDS.includes(kind)) {
      throw new Error(`Unknown kind ${kind}`);
    }
    const list = await listKebabFeatures(root, kind);
    for (const slug of list) {
      const feature = /^[A-Z]/.test(slug) ? slug : toPascalCase(slug);
      const kebab = /^[A-Z]/.test(slug)
        ? slug
            .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
            .replace(/_/g, '-')
            .toLowerCase()
        : slug;
      await migrateOne(root, kind, kebab, feature);
    }
    return;
  }

  if (args[0] === '--all') {
    for (const kind of KINDS) {
      const list = await listKebabFeatures(root, kind);
      for (const slug of list) {
        const feature = /^[A-Z]/.test(slug) ? slug : toPascalCase(slug);
        const kebab = /^[A-Z]/.test(slug)
          ? slug
              .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
              .replace(/_/g, '-')
              .toLowerCase()
          : slug;
        await migrateOne(root, kind, kebab, feature);
      }
    }
    return;
  }

  const [kind, kebab, featureArg] = args;
  if (!kind || !kebab) {
    console.error(
      'Usage: migrate-agent-ready.ts <kind> <kebab> [Pascal] | --batch <kind> | --all',
    );
    process.exit(1);
  }
  await migrateOne(root, kind as Kind, kebab, featureArg || toPascalCase(kebab));
}

const thisFile = fileURLToPath(import.meta.url);
const invoked = process.argv[1] ? path.resolve(process.argv[1]) : '';

if (invoked === thisFile) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
