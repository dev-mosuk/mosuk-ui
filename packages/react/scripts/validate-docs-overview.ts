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

const REQUIRED_SECTIONS = [
  '## Usage',
  '## Anatomy',
  '## Examples',
  '## Styling',
  '## API',
  '## Accessibility',
  '## Anti-patterns',
] as const;

const STYLING_A11Y = ['## Styling', '## Accessibility'] as const;

const PILOT = { kind: 'components', slug: 'Button', minLines: 150, minApiTableRows: 8 };

const BUTTON_PUBLIC_PROPS = [
  'as',
  'ref',
  'size',
  'format',
  'variant',
  'animation',
  'press',
  'type',
  'isDisabled',
  'isLoading',
  'isActive',
  'style',
  'className',
  'onPointerDown',
  'children',
] as const;

async function exists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

function countApiTableRows(markdown: string): number {
  const apiIdx = markdown.indexOf('## API');
  if (apiIdx < 0) {
    return 0;
  }
  const after = markdown.slice(apiIdx);
  const nextH2 = after.indexOf('\n## ', 4);
  const section = nextH2 > 0 ? after.slice(0, nextH2) : after;
  return section.split('\n').filter((line) => /^\| `[^`]+` \|/.test(line)).length;
}

function missingSections(markdown: string, sections: readonly string[]): string[] {
  return sections.filter((heading) => !markdown.includes(heading));
}

async function collectOverviews(root: string): Promise<
  Array<{ kind: string; slug: string; file: string }>
> {
  const out: Array<{ kind: string; slug: string; file: string }> = [];

  for (const kind of KINDS) {
    const kindDir = path.join(root, 'src', kind);
    if (!(await exists(kindDir))) continue;

    for (const slug of await fs.readdir(kindDir)) {
      const featureDir = path.join(kindDir, slug);
      const stat = await fs.stat(featureDir).catch(() => null);
      if (!stat?.isDirectory()) continue;

      const overview = path.join(featureDir, 'docs', 'overview.md');
      if (await exists(overview)) {
        out.push({ kind, slug, file: overview });
      }
    }
  }

  return out;
}

async function main() {
  const root = process.cwd();
  const allMode = process.argv.includes('--all');
  const overviews = await collectOverviews(root);
  const errors: string[] = [];

  for (const item of overviews) {
    const text = await fs.readFile(item.file, 'utf-8');
    const rel = path.relative(root, item.file);

    if (allMode) {
      const missing = missingSections(text, STYLING_A11Y);
      if (missing.length) {
        errors.push(`${rel}: missing ${missing.join(', ')}`);
      }
      const apiRows = countApiTableRows(text);
      const hasLegacyPropsOnly =
        text.includes('## Props (public)') && !text.includes('## API');
      if (hasLegacyPropsOnly || (text.includes('## API') && apiRows < 3)) {
        errors.push(
          `${rel}: API/Props section too thin (${apiRows} table rows, need ≥3 or full ## API)`,
        );
      }
    }

    if (item.kind === PILOT.kind && item.slug === PILOT.slug) {
      const lines = text.split('\n').length;
      if (lines < PILOT.minLines) {
        errors.push(`${rel}: pilot needs ≥${PILOT.minLines} lines (has ${lines})`);
      }
      const missing = missingSections(text, REQUIRED_SECTIONS);
      if (missing.length) {
        errors.push(`${rel}: pilot missing sections ${missing.join(', ')}`);
      }
      const apiRows = countApiTableRows(text);
      if (apiRows < PILOT.minApiTableRows) {
        errors.push(
          `${rel}: pilot API table needs ≥${PILOT.minApiTableRows} rows (has ${apiRows})`,
        );
      }
      for (const prop of BUTTON_PUBLIC_PROPS) {
        if (!text.includes(`\`${prop}\``)) {
          errors.push(`${rel}: pilot overview missing prop \`${prop}\` in API docs`);
        }
      }
    }
  }

  if (!overviews.some((o) => o.slug === PILOT.slug)) {
    errors.push(`pilot ${PILOT.kind}/${PILOT.slug} overview.md not found`);
  }

  if (errors.length) {
    console.error('validate-docs-overview: failed\n');
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    console.error(
      `\nPilot: ${PILOT.kind}/${PILOT.slug}. Use --all to require Styling/A11y on every overview.`,
    );
    process.exit(1);
  }

  console.log(
    `validate-docs-overview: ok (${overviews.length} overview(s); pilot ${PILOT.slug}${
      allMode ? '; --all' : ''
    })`,
  );
}

const thisFile = fileURLToPath(import.meta.url);
const invoked = process.argv[1] ? path.resolve(process.argv[1]) : '';

if (invoked === thisFile) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}