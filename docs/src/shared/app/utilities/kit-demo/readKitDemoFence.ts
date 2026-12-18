import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);

const DEMO_PATH_RE =
  /^(components|blocks|hooks|providers|services|layout)\/([^/]+)\/demo\/([^/]+)\.md$/;

function extractTsxFence(markdown: string): string | null {
  const match = markdown.match(/```tsx\r?\n([\s\S]*?)```/);
  if (!match?.[1]) {
    return null;
  }

  return match[1].replace(/\n$/, '');
}

function toKebabSlug(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

/**
 * Agent docs live in @mosuk/ui-mcp (published dist layout).
 * Avoids shared/mcp/lib/paths — its CSS resolve breaks Turbopack SC graphs.
 */
function resolveMosukUiDocsDir(): string | null {
  const candidates = [
    path.resolve(process.cwd(), '..', 'packages', 'mcp', 'dist', 'docs'),
    path.resolve(process.cwd(), 'packages', 'mcp', 'dist', 'docs'),
    path.resolve(process.cwd(), 'node_modules', '@@mosuk/ui', 'mcp', 'docs'),
    path.resolve(process.cwd(), '..', 'node_modules', '@@mosuk/ui', 'mcp', 'docs'),
  ];

  for (const docs of candidates) {
    if (fs.existsSync(/*turbopackIgnore: true*/ docs)) {
      return docs;
    }
  }

  try {
    const pkgRoot = path.dirname(require.resolve('@mosuk/ui-mcp/package.json'));
    const docs = path.join(pkgRoot, 'docs');
    if (fs.existsSync(/*turbopackIgnore: true*/ docs)) {
      return docs;
    }
  } catch {
    // not installed
  }

  return null;
}

/**
 * First ```tsx fence from a kit demo.
 * Prefer monorepo `packages/react/src/…` when present; otherwise
 * `## Demo: {name}` inside `@mosuk/ui-mcp` `docs/{kind}/{Feature}.md`.
 * Server Components only.
 */
export function readKitDemoFence(srcRelativePath: string): string {
  const monorepoPath = path.join(
    process.cwd(),
    '..',
    'packages',
    'react',
    'src',
    srcRelativePath,
  );

  if (fs.existsSync(/*turbopackIgnore: true*/ monorepoPath)) {
    const text = fs.readFileSync(
      /*turbopackIgnore: true*/ monorepoPath,
      'utf8',
    );
    const fence = extractTsxFence(text);
    if (fence) {
      return fence;
    }
    throw new Error(`No tsx fence in kit demo: ${srcRelativePath}`);
  }

  const parsed = srcRelativePath.match(DEMO_PATH_RE);
  if (!parsed) {
    throw new Error(
      `Invalid kit demo path (expected kind/Feature/demo/name.md): ${srcRelativePath}`,
    );
  }

  const [, kind, feature, demoName] = parsed;
  const docsDir = resolveMosukUiDocsDir();
  if (!docsDir) {
    throw new Error(
      `Kit demo missing (no monorepo src and no @mosuk/ui-mcp/docs): ${srcRelativePath}`,
    );
  }

  const candidates = [
    path.join(docsDir, kind, `${feature}.md`),
    path.join(docsDir, kind, `${toKebabSlug(feature)}.md`),
  ];

  let featureDocs: string | null = null;
  for (const file of candidates) {
    if (
      fs.existsSync(/*turbopackIgnore: true*/ file) &&
      fs.statSync(/*turbopackIgnore: true*/ file).isFile()
    ) {
      featureDocs = fs.readFileSync(/*turbopackIgnore: true*/ file, 'utf8');
      break;
    }
  }

  if (!featureDocs) {
    throw new Error(
      `Kit feature docs missing in @mosuk/ui-mcp/docs/${kind}/${feature}.md: ${srcRelativePath}`,
    );
  }

  const demoHeader = `## Demo: ${demoName}`;
  const demoIndex = featureDocs.indexOf(demoHeader);
  if (demoIndex === -1) {
    throw new Error(
      `Demo section "${demoHeader}" not found in @mosuk/ui-mcp/docs/${kind}/${feature}.md`,
    );
  }

  const afterHeader = featureDocs.slice(demoIndex + demoHeader.length);
  const nextHeader = afterHeader.search(/\n## /);
  const demoBody =
    nextHeader === -1 ? afterHeader : afterHeader.slice(0, nextHeader);

  const fence = extractTsxFence(demoBody);
  if (!fence) {
    throw new Error(
      `No tsx fence under "${demoHeader}" in @mosuk/ui-mcp/docs/${kind}/${feature}.md`,
    );
  }

  return fence;
}
