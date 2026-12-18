import { promises as fs } from 'fs';
import * as path from 'path';

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function copy(src: string, dest: string) {
  const stats = await fs.stat(src);
  if (stats.isDirectory()) {
    await fs.mkdir(dest, { recursive: true });
    const entries = await fs.readdir(src);
    for (const entry of entries) {
      await copy(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.copyFile(src, dest);
  }
}

type JsExport = {
  import: {
    types?: string;
    default: string;
  };
};
type CssExport = { style: string; default: string };
type JsonExport = { default: string };
type PackageExport = JsExport | CssExport | JsonExport;

const PUBLISH_PACKAGE_FIELDS = [
  'name',
  'version',
  'author',
  'license',
  'type',
  'bin',
  'dependencies',
  'peerDependencies',
  'peerDependenciesMeta',
] as const;

export async function updateExports(root = process.cwd()) {
  const distDir = path.join(root, 'dist');
  const pkgDistPath = path.join(distDir, 'package.json');
  const pkgText = await fs.readFile(pkgDistPath, 'utf-8');
  const pkg = JSON.parse(pkgText);

  const exportMap: Record<string, PackageExport> = {};

  const indexCssPath = path.join(distDir, 'index.css');
  if (await exists(indexCssPath)) {
    const cssExport: CssExport = {
      style: './index.css',
      default: './index.css',
    };
    exportMap['.'] = cssExport;
    exportMap['./index.css'] = cssExport;
    pkg.style = './index.css';
  }

  async function walkDirs(dir: string) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const fullDir = path.join(dir, entry.name);
        const indexJs = path.join(fullDir, 'index.js');
        if (await exists(indexJs)) {
          const rel = path.relative(distDir, fullDir).replace(/\\/g, '/');
          const key = './' + rel;
          const defaultPath = './' + rel + '/index.js';
          const typesPath = './' + rel + '/index.d.ts';
          exportMap[key] = (await exists(path.join(fullDir, 'index.d.ts')))
            ? { import: { types: typesPath, default: defaultPath } }
            : { import: { default: defaultPath } };
        }
        await walkDirs(fullDir);
      }
    }
  }

  await walkDirs(distDir);

  const toKebabSlug = (name: string) =>
    name
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .replace(/_/g, '-')
      .toLowerCase();

  // PascalCase folder → also export legacy kebab subpath (same target).
  // Avoids src/*.ts shims that collide with folders on case-insensitive FS (button.ts vs Button/).
  for (const key of Object.keys(exportMap)) {
    const match = key.match(
      /^\.\/(components|blocks|hooks|providers|services|layout)\/([^/]+)$/,
    );
    if (!match) continue;
    const [, kind, slug] = match;
    const kebab = toKebabSlug(slug);
    if (kebab === slug) continue;
    const kebabKey = `./${kind}/${kebab}`;
    if (!exportMap[kebabKey]) {
      exportMap[kebabKey] = exportMap[key];
    }
  }

  // Legacy hyphenated file shims: src/blocks/hero-sheet.ts → dist/blocks/hero-sheet.js
  for (const kind of [
    'components',
    'blocks',
    'hooks',
    'providers',
    'services',
    'layout',
  ] as const) {
    const kindDir = path.join(distDir, kind);
    if (!(await exists(kindDir))) {
      continue;
    }

    const entries = await fs.readdir(kindDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile() || !entry.name.endsWith('.js')) {
        continue;
      }

      const base = entry.name.slice(0, -3);
      const key = `./${kind}/${base}`;
      if (exportMap[key]) {
        continue;
      }

      const defaultPath = `./${kind}/${base}.js`;
      const typesPath = `./${kind}/${base}.d.ts`;
      exportMap[key] = (await exists(path.join(kindDir, `${base}.d.ts`)))
        ? { import: { types: typesPath, default: defaultPath } }
        : { import: { default: defaultPath } };
    }
  }

  // MCP public API + stdio bin entry (not a feature index.js walk hit).
  const mcpIndex = path.join(distDir, 'mcp', 'index.js');
  if (await exists(mcpIndex)) {
    exportMap['./mcp'] = (await exists(path.join(distDir, 'mcp', 'index.d.ts')))
      ? {
          import: {
            types: './mcp/index.d.ts',
            default: './mcp/index.js',
          },
        }
      : { import: { default: './mcp/index.js' } };
  }

  exportMap['./package.json'] = { default: './package.json' };

  if (pkg.bin && typeof pkg.bin === 'object') {
    const bin = { ...(pkg.bin as Record<string, string>) };
    for (const [name, target] of Object.entries(bin)) {
      bin[name] = target.replace(/^\.\/dist\//, './');
    }
    pkg.bin = bin;
  }

  pkg.exports = exportMap;
  await fs.writeFile(pkgDistPath, JSON.stringify(pkg, null, 2) + '\n', 'utf-8');
  console.log('Updated exports based on index.js files');
}

function stylesPackageRoot(reactRoot = process.cwd()) {
  return path.join(reactRoot, '..', 'styles');
}

/**
 * Rebuild @mosuk-ui/styles utilities/{components,blocks,layout}/styles.css.
 * Inlines Feature/styles/utilities.css from packages/react so Tailwind never
 * resolves deep relative paths into components/*.
 */
export async function syncUtilitiesBarrels(root = process.cwd()) {
  const srcDir = path.join(root, 'src');
  const stylesDir = path.join(stylesPackageRoot(root), 'styles');

  async function rewrite(kind: string) {
    const kindDir = path.join(srcDir, kind);
    const outFile = path.join(stylesDir, 'utilities', kind, 'styles.css');
    if (!(await exists(kindDir))) {
      return;
    }

    const entries = await fs.readdir(kindDir, { withFileTypes: true });
    const parts: string[] = [];

    for (const entry of entries.sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }),
    )) {
      if (!entry.isDirectory()) continue;
      const util = path.join(kindDir, entry.name, 'styles', 'utilities.css');
      if (!(await exists(util))) continue;
      const body = (await fs.readFile(util, 'utf-8')).trim();
      if (!body) continue;
      parts.push(`/* ${kind}/${entry.name} */\n${body}`);
    }

    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(
      outFile,
      parts.length ? `${parts.join('\n\n')}\n` : '',
      'utf-8',
    );
  }

  await rewrite('components');
  await rewrite('blocks');
  await rewrite('layout');
}

export async function copyDistCss(root = process.cwd()) {
  const srcDir = path.join(root, 'src');
  const distDir = path.join(root, 'dist');
  const stylesPkg = stylesPackageRoot(root);

  await syncUtilitiesBarrels(root);
  // Self-contained publish: ship a full CSS copy inside mosuk-ui dist.
  await copy(path.join(stylesPkg, 'index.css'), path.join(distDir, 'index.css'));
  await copy(path.join(stylesPkg, 'styles'), path.join(distDir, 'styles'));

  async function copyCssModules(srcRoot: string, destRoot: string) {
    const items = await fs.readdir(srcRoot, { withFileTypes: true });
    for (const item of items) {
      const srcPath = path.join(srcRoot, item.name);
      const destPath = path.join(destRoot, item.name);
      if (item.isDirectory()) {
        await copyCssModules(srcPath, destPath);
      } else if (item.isFile() && item.name.endsWith('.css')) {
        if (item.name === 'index.css') continue;
        await fs.mkdir(path.dirname(destPath), { recursive: true });
        await fs.copyFile(srcPath, destPath);
      }
    }
  }

  await copyCssModules(srcDir, distDir);
}

/** Workspace-only deps: CSS is copied into dist/, consumers do not need them. */
const DIST_OMIT_DEPENDENCIES = new Set(['@mosuk-ui/styles']);

export async function writeDistPackage(root = process.cwd()) {
  const distDir = path.join(root, 'dist');
  const rootPkgPath = path.join(root, 'package.json');
  const rootPkg = JSON.parse(await fs.readFile(rootPkgPath, 'utf-8')) as Record<
    string,
    unknown
  >;

  const distPkg: Record<string, unknown> = {};
  for (const field of PUBLISH_PACKAGE_FIELDS) {
    if (rootPkg[field] === undefined) continue;
    if (field === 'dependencies' && rootPkg.dependencies) {
      const deps = { ...(rootPkg.dependencies as Record<string, string>) };
      for (const name of DIST_OMIT_DEPENDENCIES) {
        delete deps[name];
      }
      distPkg.dependencies = deps;
      continue;
    }
    distPkg[field] = rootPkg[field];
  }

  await fs.mkdir(distDir, { recursive: true });
  await fs.writeFile(
    path.join(distDir, 'package.json'),
    JSON.stringify(distPkg, null, 2) + '\n',
    'utf-8',
  );
}

const REQUIRED_ROOT_DOCS = [
  'README.md',
  'AGENTS.md',
  'DESIGN.md',
  'COMPOSITION.md',
] as const;

const AGENT_SOURCE_KINDS = [
  'components',
  'blocks',
  'hooks',
  'providers',
  'services',
  'layout',
] as const;

function toKebabSlug(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

async function copyTsxTree(srcDir: string, destDir: string): Promise<number> {
  let count = 0;
  if (!(await exists(srcDir))) {
    return 0;
  }

  const entries = await fs.readdir(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      if (
        entry.name === 'demo' ||
        entry.name === 'docs' ||
        entry.name === 'styles' ||
        entry.name === 'node_modules'
      ) {
        continue;
      }
      count += await copyTsxTree(src, dest);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.tsx')) {
      continue;
    }

    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.copyFile(src, dest);
    count += 1;
  }

  return count;
}

/** Snapshot public .tsx into dist/agent for MCP get_component_source. */
export async function copyAgentSources(root = process.cwd()): Promise<number> {
  const srcRoot = path.join(root, 'src');
  const agentRoot = path.join(root, 'dist', 'agent');
  let total = 0;

  await fs.rm(agentRoot, { recursive: true, force: true });
  await fs.mkdir(agentRoot, { recursive: true });

  for (const kind of AGENT_SOURCE_KINDS) {
    const kindDir = path.join(srcRoot, kind);
    if (!(await exists(kindDir))) {
      continue;
    }

    const features = await fs.readdir(kindDir, { withFileTypes: true });
    for (const feature of features) {
      if (!feature.isDirectory()) {
        continue;
      }

      const slug = toKebabSlug(feature.name);
      const dest = path.join(agentRoot, kind, slug);
      total += await copyTsxTree(path.join(kindDir, feature.name), dest);
    }
  }

  console.log(`copy-agent-sources: ${total} .tsx file(s) → dist/agent`);
  return total;
}

export async function copyPackageGuides(root = process.cwd()): Promise<void> {
  const guidesSrc = path.join(root, 'guides');
  const guidesDest = path.join(root, 'dist', 'guides');

  if (!(await exists(guidesSrc))) {
    return;
  }

  await fs.rm(guidesDest, { recursive: true, force: true });
  await copy(guidesSrc, guidesDest);
}

export async function copyDistMetadata(root = process.cwd()) {
  const distDir = path.join(root, 'dist');
  const licenseSrc = path.join(root, 'LICENSE');
  const typesSrc = path.join(root, 'src', 'types');

  await writeDistPackage(root);

  for (const name of REQUIRED_ROOT_DOCS) {
    const src = path.join(root, name);
    if (!(await exists(src))) {
      throw new Error(
        `Missing required package doc "${name}" at kit root — required for dist/ npm artifact`,
      );
    }
    await copy(src, path.join(distDir, name));
  }

  if (await exists(licenseSrc)) {
    await copy(licenseSrc, path.join(distDir, 'LICENSE'));
  }

  if (await exists(typesSrc)) {
    await copy(typesSrc, path.join(distDir, 'types'));
  }

  await copyPackageGuides(root);
  await copyAgentSources(root);

  const overviewSrc = path.join(root, 'src', 'mcp', 'content-overview.md');
  if (await exists(overviewSrc)) {
    await fs.mkdir(path.join(distDir, 'docs', 'guides'), { recursive: true });
    await fs.copyFile(
      overviewSrc,
      path.join(distDir, 'docs', 'guides', 'overview.md'),
    );
    await fs.mkdir(path.join(distDir, 'mcp'), { recursive: true });
    await fs.copyFile(
      overviewSrc,
      path.join(distDir, 'mcp', 'content-overview.md'),
    );
  }
}

export async function assertNoAliasImports(root = process.cwd()) {
  const distDir = path.join(root, 'dist');
  const leftover: string[] = [];

  async function walk(dir: string) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
        continue;
      }
      if (!entry.isFile()) continue;
      if (!/\.(js|jsx|mjs|cjs|d\.ts)$/.test(entry.name)) continue;
      const text = await fs.readFile(full, 'utf-8');
      if (text.includes("'@/") || text.includes('"@/')) {
        leftover.push(path.relative(distDir, full));
      }
    }
  }

  await walk(distDir);

  if (leftover.length) {
    throw new Error(
      `dist/ still contains @/ imports (tsc-alias must run after CSS copy):\n${leftover
        .slice(0, 20)
        .join('\n')}`,
    );
  }
}
