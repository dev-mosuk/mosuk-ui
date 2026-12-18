/**
 * Rename docs app routes kebab → PascalCase, add redirects stubs list,
 * wire readKitDemoFence for Main pages that still use inline code.
 *
 * Run from ui.mosuk.ru/ui.mosuk.ru:
 *   node --loader ts-node/esm scripts/migrate-docs-routes.ts
 */
import { promises as fs } from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const AREAS = [
  'components',
  'blocks',
  'hooks',
  'providers',
  'services',
  'layout',
] as const;

function toPascalCase(kebab: string): string {
  if (/^[A-Z]/.test(kebab)) return kebab;
  return kebab
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function toKebab(name: string): string {
  if (!/^[A-Z]/.test(name)) return name;
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

async function exists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function walkFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  if (!(await exists(dir))) return out;
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walkFiles(full)));
    else out.push(full);
  }
  return out;
}

async function renameCaseSafe(
  parent: string,
  fromName: string,
  toName: string,
): Promise<void> {
  if (fromName === toName) return;
  const from = path.join(parent, fromName);
  const to = path.join(parent, toName);
  if (!(await exists(from))) return;
  if (fromName.toLowerCase() === toName.toLowerCase()) {
    const tmp = path.join(parent, `${fromName}__migrate_tmp`);
    await fs.rename(from, tmp);
    await fs.rename(tmp, to);
  } else if (!(await exists(to))) {
    await fs.rename(from, to);
  }
}

function extractTsxFenceFromMain(source: string): string | null {
  // Demo.Code language='tsx' code={code} with const code = `...`
  const match = source.match(
    /const code\s*=\s*`([\s\S]*?)`\s*;?\s*(?:\n|\/\/|return)/,
  );
  if (match?.[1]) return match[1].replace(/^\n/, '').replace(/\n$/, '');
  return null;
}

async function main() {
  const appRoot = process.cwd();
  const srcApp = path.join(appRoot, 'src', 'app');
  const kitSrc = path.join(appRoot, '..', '@mosuk/ui', 'src');
  const redirects: Array<{ source: string; destination: string }> = [];

  for (const area of AREAS) {
    const areaDir = path.join(srcApp, area);
    if (!(await exists(areaDir))) continue;
    const folders = await fs.readdir(areaDir);

    for (const folder of folders) {
      const full = path.join(areaDir, folder);
      const st = await fs.stat(full).catch(() => null);
      if (!st?.isDirectory()) continue;

      const pascal = toPascalCase(folder);
      const kebab = toKebab(folder === pascal ? folder : folder);

      if (folder !== pascal) {
        await renameCaseSafe(areaDir, folder, pascal);
        redirects.push({
          source: `/${area}/${kebab}`,
          destination: `/${area}/${pascal}`,
        });
      }

      const routeDir = path.join(areaDir, pascal);
      // rewrite @/app/{area}/{old}/
      const files = await walkFiles(routeDir);
      for (const file of files) {
        if (!/\.(ts|tsx)$/.test(file)) continue;
        let text = await fs.readFile(file, 'utf8');
        const next = text
          .replaceAll(`@/app/${area}/${kebab}/`, `@/app/${area}/${pascal}/`)
          .replaceAll(`@/app/${area}/${folder}/`, `@/app/${area}/${pascal}/`);
        if (next !== text) await fs.writeFile(file, next, 'utf8');
      }

      // Ensure kit demo exists; enrich from Main inline code when richer
      const mainCandidates = files.filter((f) => /Page\w+Main\.tsx$/.test(f));
      for (const mainFile of mainCandidates) {
        const src = await fs.readFile(mainFile, 'utf8');
        const fence = extractTsxFenceFromMain(src);
        const kitDemoDir = path.join(kitSrc, area, pascal, 'demo');
        const kitDemoLegacy = path.join(
          kitSrc,
          area,
          kebab,
          '.partials',
          'demo',
        );
        let demoPath = path.join(kitDemoDir, 'main.md');
        if (!(await exists(path.dirname(demoPath)))) {
          if (await exists(kitDemoLegacy)) {
            demoPath = path.join(kitDemoLegacy, 'main.md');
          } else {
            await fs.mkdir(kitDemoDir, { recursive: true });
          }
        }
        if (fence && fence.trim().length > 40) {
          const hasImport = /from '@mosuk\/ui\//.test(fence);
          const body = hasImport
            ? `\`\`\`tsx\n${fence.trim()}\n\`\`\`\n`
            : `\`\`\`tsx\n'use client';\n\n${fence.trim()}\n\`\`\`\n`;
          await fs.mkdir(path.dirname(demoPath), { recursive: true });
          // only write if missing or stub-sized
          let shouldWrite = true;
          if (await exists(demoPath)) {
            const existing = await fs.readFile(demoPath, 'utf8');
            if (existing.length > body.length + 50) shouldWrite = false;
          }
          if (shouldWrite) await fs.writeFile(demoPath, body, 'utf8');
        }
      }
    }
  }

  // Update menu hrefs kebab → Pascal for kit areas
  const menuPath = path.join(
    appRoot,
    'src/shared/app/constants/menu/constants.ts',
  );
  let menu = await fs.readFile(menuPath, 'utf8');
  for (const area of AREAS) {
    menu = menu.replace(
      new RegExp(`(href:\\s*')/${area}/([a-z][a-z0-9-]*)(')`, 'g'),
      (_m, a, slug, c) => `${a}/${area}/${toPascalCase(slug)}${c}`,
    );
  }
  await fs.writeFile(menuPath, menu, 'utf8');

  // Print redirects to merge into next.config
  const outPath = path.join(appRoot, 'scripts/generated-redirects.json');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(redirects, null, 2), 'utf8');
  console.log(`renamed routes; wrote ${redirects.length} redirects → ${outPath}`);
}

const thisFile = fileURLToPath(import.meta.url);
const invoked = process.argv[1] ? path.resolve(process.argv[1]) : '';

if (invoked === thisFile) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
