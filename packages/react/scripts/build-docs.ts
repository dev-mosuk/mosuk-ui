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

/** PascalCase / camelCase folder → kebab docs slug for URL/MCP compat. */
function toKebabSlug(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readDirSafe(dir: string): Promise<string[]> {
  if (!(await exists(dir))) {
    return [];
  }

  return fs.readdir(dir);
}

async function collectFeatureDocs(
  root: string,
): Promise<Array<{ kind: string; slug: string; body: string }>> {
  const out: Array<{ kind: string; slug: string; body: string }> = [];

  for (const kind of KINDS) {
    const kindDir = path.join(root, 'src', kind);
    const slugs = await readDirSafe(kindDir);

    for (const slug of slugs) {
      const featureDir = path.join(kindDir, slug);
      const stat = await fs.stat(featureDir).catch(() => null);
      if (!stat?.isDirectory()) {
        continue;
      }

      const docsDirs = [
        path.join(featureDir, 'docs'),
        path.join(featureDir, '.partials', 'docs'),
      ];

      let docsDir: string | null = null;
      for (const candidate of docsDirs) {
        if (await exists(candidate)) {
          docsDir = candidate;
          break;
        }
      }

      if (!docsDir) {
        continue;
      }

      const files = (await fs.readdir(docsDir))
        .filter((name) => name.endsWith('.md'))
        .sort();

      if (!files.length) {
        continue;
      }

      const parts: string[] = [];
      for (const file of files) {
        const text = await fs.readFile(path.join(docsDir, file), 'utf-8');
        parts.push(text.trim());
      }

      const demoDirs = [
        path.join(featureDir, 'demo'),
        path.join(featureDir, '.partials', 'demo'),
      ];

      const demoParts: string[] = [];
      for (const demoDir of demoDirs) {
        if (!(await exists(demoDir))) {
          continue;
        }

        const demoFiles = (await fs.readdir(demoDir))
          .filter((name) => name.endsWith('.md'))
          .sort();

        for (const file of demoFiles) {
          const text = await fs.readFile(path.join(demoDir, file), 'utf-8');
          const title = file.replace(/\.md$/, '');
          demoParts.push(`## Demo: ${title}\n\n${text.trim()}`);
        }
      }

      if (demoParts.length) {
        parts.push(demoParts.join('\n\n'));
      }

      out.push({
        kind,
        slug,
        body: parts.join('\n\n---\n\n') + '\n',
      });
    }
  }

  return out.sort((a, b) =>
    `${a.kind}/${a.slug}`.localeCompare(`${b.kind}/${b.slug}`),
  );
}

function buildLlmsTxt(
  features: Array<{ kind: string; slug: string }>,
): string {
  const lines = [
    '# @mosuk/ui',
    '',
    '> UI kit for Next.js + Tailwind CSS 4. Import subpaths only.',
    '',
    'MCP stdio: npx -y @mosuk/ui-mcp@latest',
    'MCP HTTP: https://ui.mosuk.ru/api/mcp',
    'AGENTS: ../AGENTS.md',
    'DESIGN: ../DESIGN.md',
    'COMPOSITION: ../COMPOSITION.md',
    '',
    '## Docs',
    '',
  ];

  for (const feature of features) {
    lines.push(
      `- [${feature.kind}/${feature.slug}](./${feature.kind}/${feature.slug}.md): @mosuk/ui/${feature.kind}/${feature.slug}`,
    );
  }

  lines.push('', '## Recipes', '', '- [app-shell](./recipes/app-shell.md)');

  if (!features.length) {
    lines.push('- (no feature docs yet — add `.partials/docs` under features)');
  }

  lines.push('');
  return lines.join('\n');
}

function buildLlmsFull(
  features: Array<{ kind: string; slug: string; body: string }>,
): string {
  const lines = [
    '# @mosuk/ui — full feature docs',
    '',
    '> Concatenated kit-md from src/**/docs and demo/*.md (build-docs).',
    '',
    'Index: ./llms.txt',
    'Guides: ./guides/',
    '',
  ];

  for (const feature of features) {
    lines.push(`---\n\n# ${feature.kind}/${feature.slug}\n\n`);
    lines.push(feature.body.trim());
    lines.push('\n');
  }

  return lines.join('\n').trim() + '\n';
}

function buildLlmsComponentsTxt(
  features: Array<{ kind: string; slug: string }>,
): string {
  const lines = ['# @mosuk/ui components', ''];

  for (const feature of features.filter((f) => f.kind === 'components')) {
    lines.push(
      `- ${feature.slug}: @mosuk/ui/components/${feature.slug} → components/${feature.slug}.md`,
    );
  }

  if (lines.length === 2) {
    lines.push('- (empty)');
  }

  lines.push('');
  return lines.join('\n');
}

async function publishAgentGuides(
  docsDir: string,
  root: string,
): Promise<number> {
  const guidesDir = path.join(docsDir, 'guides');
  await fs.mkdir(guidesDir, { recursive: true });

  let copied = 0;

  const rootDocs: Array<{ src: string; dest: string }> = [
    { src: path.join(root, 'AGENTS.md'), dest: 'package-agents.md' },
    { src: path.join(root, 'AGENTS.md'), dest: 'agents.md' },
    { src: path.join(root, 'DESIGN.md'), dest: 'design.md' },
    { src: path.join(root, 'COMPOSITION.md'), dest: 'composition.md' },
    {
      src: path.join(root, '..', 'mcp', 'src', 'content-overview.md'),
      dest: 'overview.md',
    },
  ];

  for (const item of rootDocs) {
    if (await exists(item.src)) {
      await fs.copyFile(item.src, path.join(guidesDir, item.dest));
      copied += 1;
    }
  }

  const kitTemplate = path.join(root, 'docs', 'KIT_OVERVIEW_TEMPLATE.md');
  if (await exists(kitTemplate)) {
    await fs.copyFile(
      kitTemplate,
      path.join(guidesDir, 'KIT_OVERVIEW_TEMPLATE.md'),
    );
    copied += 1;
  }

  return copied;
}

async function publishRecipes(
  docsDir: string,
  root: string,
): Promise<number> {
  const recipesSrc = path.join(root, 'src', 'recipes');
  if (!(await exists(recipesSrc))) {
    return 0;
  }

  const recipesDest = path.join(docsDir, 'recipes');
  await fs.mkdir(recipesDest, { recursive: true });

  let copied = 0;
  const entries = await fs.readdir(recipesSrc, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    const dir = path.join(recipesSrc, entry.name);
    const files = (await fs.readdir(dir)).filter(
      (name) => name.endsWith('.tsx') || name.endsWith('.md'),
    );

    if (!files.length) {
      continue;
    }

    const slug = toKebabSlug(entry.name);
    const parts: string[] = [
      `# Recipe: ${entry.name}`,
      '',
      `Source: packages/react/src/recipes/${entry.name}/ (not a public @mosuk/ui export).`,
      '',
    ];

    for (const file of files.sort()) {
      const body = await fs.readFile(path.join(dir, file), 'utf-8');
      const lang = file.endsWith('.tsx') ? 'tsx' : 'md';
      parts.push(`## ${file}`, '', '```' + lang, body.trim(), '```', '');
    }

    await fs.writeFile(
      path.join(recipesDest, `${slug}.md`),
      parts.join('\n').trim() + '\n',
      'utf-8',
    );
    copied += 1;
  }

  return copied;
}

export async function buildDocs(root = process.cwd()): Promise<void> {
  const distDir = path.join(root, 'dist');
  const docsDir = path.join(distDir, 'docs');

  await fs.mkdir(docsDir, { recursive: true });

  const features = await collectFeatureDocs(root);

  for (const feature of features) {
    const kindDir = path.join(docsDir, feature.kind);
    await fs.mkdir(kindDir, { recursive: true });
    await fs.writeFile(
      path.join(kindDir, `${feature.slug}.md`),
      feature.body,
      'utf-8',
    );

    const kebab = toKebabSlug(feature.slug);
    if (kebab !== feature.slug) {
      await fs.writeFile(path.join(kindDir, `${kebab}.md`), feature.body, 'utf-8');
    }
  }

  await fs.writeFile(
    path.join(docsDir, 'llms.txt'),
    buildLlmsTxt(features),
    'utf-8',
  );
  await fs.writeFile(
    path.join(docsDir, 'llms-components.txt'),
    buildLlmsComponentsTxt(features),
    'utf-8',
  );
  await fs.writeFile(
    path.join(docsDir, 'llms-full.txt'),
    buildLlmsFull(features),
    'utf-8',
  );

  const guideCount = await publishAgentGuides(docsDir, root);
  const recipeCount = await publishRecipes(docsDir, root);

  console.log(
    `build-docs: wrote ${features.length} feature md file(s), llms-full.txt, ${guideCount} guide file(s), ${recipeCount} recipe(s) → dist/docs`,
  );
}

async function main() {
  await buildDocs(process.cwd());
}

const thisFile = fileURLToPath(import.meta.url);
const invoked = process.argv[1] ? path.resolve(process.argv[1]) : '';

if (invoked === thisFile) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
