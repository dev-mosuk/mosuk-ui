import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const mcpRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const monorepoRoot = path.resolve(mcpRoot, '..', '..');
const kitRoot = path.join(monorepoRoot, 'packages', 'ui');
const kitDist = path.join(kitRoot, 'dist');
const kitSrc = path.join(kitRoot, 'src');
const stylesTheme = path.join(
  kitRoot,
  'styles',
  'theme',
  'tailwindcss',
  'style.css',
);
const mcpDist = path.join(mcpRoot, 'dist');

const AGENT_SOURCE_KINDS = [
  'components',
  'blocks',
  'hooks',
  'providers',
  'services',
  'layout',
] as const;

async function exists(target: string): Promise<boolean> {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

async function copyDir(src: string, dest: string): Promise<void> {
  if (!(await exists(src))) {
    return;
  }
  await fs.cp(src, dest, { recursive: true, force: true });
}

async function writeDistPackage(): Promise<void> {
  const rootPkg = JSON.parse(
    await fs.readFile(path.join(mcpRoot, 'package.json'), 'utf8'),
  ) as Record<string, unknown>;

  const distPkg: Record<string, unknown> = {
    name: rootPkg.name,
    version: rootPkg.version,
    author: rootPkg.author,
    license: rootPkg.license,
    type: rootPkg.type,
    repository: rootPkg.repository,
    publishConfig: rootPkg.publishConfig,
    bin: {
      'mosuk-ui-mcp': './mosuk-ui-mcp.js',
    },
    exports: {
      '.': {
        import: {
          types: './index.d.ts',
          default: './index.js',
        },
      },
      './package.json': './package.json',
    },
    dependencies: rootPkg.dependencies,
  };

  await fs.mkdir(mcpDist, { recursive: true });
  await fs.writeFile(
    path.join(mcpDist, 'package.json'),
    `${JSON.stringify(distPkg, null, 2)}\n`,
    'utf8',
  );
}

async function writeCatalogJson(): Promise<void> {
  const kitPkgPath = path.join(kitDist, 'package.json');
  if (!(await exists(kitPkgPath))) {
    throw new Error(
      `Missing kit dist package.json at ${kitPkgPath}. Build @mosuk/ui first.`,
    );
  }

  const kitPkg = JSON.parse(await fs.readFile(kitPkgPath, 'utf8')) as {
    exports?: Record<string, unknown>;
  };
  const exports = Object.keys(kitPkg.exports ?? {}).filter((key) =>
    /^\.\/(components|blocks|hooks|providers|services|layout)\//.test(key),
  );

  await fs.writeFile(
    path.join(mcpDist, 'catalog.json'),
    `${JSON.stringify({ exports }, null, 2)}\n`,
    'utf8',
  );
}

async function copyFeatureStyles(): Promise<void> {
  for (const kind of AGENT_SOURCE_KINDS) {
    const kindDir = path.join(kitSrc, kind);
    if (!(await exists(kindDir))) {
      continue;
    }

    const features = await fs.readdir(kindDir, { withFileTypes: true });
    for (const feature of features) {
      if (!feature.isDirectory()) {
        continue;
      }

      const stylesSrc = path.join(kindDir, feature.name, 'styles');
      if (!(await exists(stylesSrc))) {
        continue;
      }

      const stylesDest = path.join(mcpDist, kind, feature.name, 'styles');
      await fs.mkdir(stylesDest, { recursive: true });

      for (const name of ['styles.module.css', 'utilities.css']) {
        const file = path.join(stylesSrc, name);
        if (await exists(file)) {
          await fs.copyFile(file, path.join(stylesDest, name));
        }
      }
    }
  }
}

async function copyThemeCss(): Promise<void> {
  if (!(await exists(stylesTheme))) {
    throw new Error(`Missing theme css at ${stylesTheme}`);
  }

  const dest = path.join(mcpDist, 'styles', 'theme', 'tailwindcss', 'style.css');
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.copyFile(stylesTheme, dest);
}

async function stripKitAgentArtifacts(): Promise<void> {
  for (const name of ['docs', 'guides', 'agent', 'mcp']) {
    await fs.rm(path.join(kitDist, name), { recursive: true, force: true });
  }
}

async function ensureStdioExecutable(): Promise<void> {
  const bin = path.join(mcpDist, 'mosuk-ui-mcp.js');
  if (!(await exists(bin))) {
    throw new Error(`Missing MCP bin entry at ${bin}`);
  }
  await fs.chmod(bin, 0o755);
}

async function main(): Promise<void> {
  if (!(await exists(kitDist))) {
    throw new Error(
      `Kit dist missing at ${kitDist}. Run @mosuk/ui build before @mosuk/ui-mcp.`,
    );
  }

  await writeDistPackage();

  await copyDir(path.join(kitDist, 'docs'), path.join(mcpDist, 'docs'));
  await copyDir(path.join(mcpRoot, 'src', 'recipes'), path.join(mcpDist, 'docs', 'recipes'));
  await copyDir(path.join(kitDist, 'guides'), path.join(mcpDist, 'guides'));
  await copyDir(path.join(kitDist, 'agent'), path.join(mcpDist, 'agent'));
  await copyDir(path.join(mcpRoot, 'cursor'), path.join(mcpDist, 'cursor'));

  const overviewSrc = path.join(mcpRoot, 'src', 'content-overview.md');
  if (await exists(overviewSrc)) {
    await fs.mkdir(path.join(mcpDist, 'docs', 'guides'), { recursive: true });
    await fs.copyFile(
      overviewSrc,
      path.join(mcpDist, 'docs', 'guides', 'overview.md'),
    );
    await fs.copyFile(overviewSrc, path.join(mcpDist, 'content-overview.md'));
  }

  const readmeSrc = path.join(mcpRoot, 'README.md');
  if (await exists(readmeSrc)) {
    await fs.copyFile(readmeSrc, path.join(mcpDist, 'README.md'));
  }

  for (const name of ['AGENTS.md', 'DESIGN.md', 'COMPOSITION.md'] as const) {
    const src = path.join(kitRoot, name);
    if (await exists(src)) {
      await fs.copyFile(src, path.join(mcpDist, name));
    }
  }

  await writeCatalogJson();
  await copyFeatureStyles();
  await copyThemeCss();
  await ensureStdioExecutable();
  await stripKitAgentArtifacts();

  console.log(
    'assemble-content: docs/guides/agent/catalog/cursor/styles → @mosuk/ui-mcp dist; stripped from @mosuk/ui dist',
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
