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

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function hasDocs(featureDir: string): Promise<boolean> {
  return (
    (await exists(path.join(featureDir, 'docs'))) ||
    (await exists(path.join(featureDir, '.partials', 'docs')))
  );
}

async function hasDemoMd(featureDir: string): Promise<boolean> {
  for (const dir of [
    path.join(featureDir, 'demo'),
    path.join(featureDir, '.partials', 'demo'),
  ]) {
    if (!(await exists(dir))) continue;
    const files = await fs.readdir(dir);
    if (files.some((name) => name.endsWith('.md'))) return true;
  }
  return false;
}

function isPascalCase(name: string): boolean {
  return /^[A-Z][A-Za-z0-9]*$/.test(name);
}

async function main() {
  const root = process.cwd();
  const gaps: Array<{
    kind: string;
    slug: string;
    pascal: boolean;
    docs: boolean;
    demo: boolean;
    partials: boolean;
  }> = [];

  for (const kind of KINDS) {
    const kindDir = path.join(root, 'src', kind);
    if (!(await exists(kindDir))) continue;
    const entries = await fs.readdir(kindDir);

    for (const slug of entries) {
      if (slug.endsWith('.ts') || slug.endsWith('.tsx')) continue;
      const featureDir = path.join(kindDir, slug);
      const stat = await fs.stat(featureDir).catch(() => null);
      if (!stat?.isDirectory()) continue;

      const docs = await hasDocs(featureDir);
      const demo = await hasDemoMd(featureDir);
      const partials = await exists(path.join(featureDir, '.partials'));
      const pascal = isPascalCase(slug);

      if (!docs || !demo || !pascal || partials) {
        gaps.push({ kind, slug, pascal, docs, demo, partials });
      }
    }
  }

  const missingDocs = gaps.filter((g) => !g.docs);
  const missingDemo = gaps.filter((g) => !g.demo);
  const notPascal = gaps.filter((g) => !g.pascal);
  const stillPartials = gaps.filter((g) => g.partials);

  console.log(`features with gaps: ${gaps.length}`);
  console.log(`  missing docs: ${missingDocs.length}`);
  console.log(`  missing demo md: ${missingDemo.length}`);
  console.log(`  not PascalCase: ${notPascal.length}`);
  console.log(`  still .partials: ${stillPartials.length}`);
  console.log('');

  for (const g of gaps) {
    const flags = [
      g.docs ? '' : 'docs',
      g.demo ? '' : 'demo',
      g.pascal ? '' : 'kebab',
      g.partials ? 'partials' : '',
    ]
      .filter(Boolean)
      .join(',');
    console.log(`${g.kind}/${g.slug}  [${flags}]`);
  }

  if (gaps.length) process.exitCode = 1;
}

const thisFile = fileURLToPath(import.meta.url);
const invoked = process.argv[1] ? path.resolve(process.argv[1]) : '';

if (invoked === thisFile) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
