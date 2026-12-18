import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

/**
 * Resolve installed / sibling @mosuk/ui package root (the published `dist/` layout).
 */
export function resolveMosukUiPackageRoot(): string | null {
  const sibling = path.resolve(
    process.cwd(),
    '..',
    'packages',
    'react',
    'dist',
  );
  if (fs.existsSync(path.join(sibling, 'package.json'))) {
    return sibling;
  }

  const siblingFromWorkspace = path.resolve(
    process.cwd(),
    'packages',
    'react',
    'dist',
  );
  if (fs.existsSync(path.join(siblingFromWorkspace, 'package.json'))) {
    return siblingFromWorkspace;
  }

  try {
    return path.dirname(require.resolve('@mosuk/ui/package.json'));
  } catch {
    try {
      return path.dirname(require.resolve('@mosuk/ui/index.css'));
    } catch {
      return null;
    }
  }
}

/**
 * Resolve @mosuk/ui-mcp package root (agent docs, guides, catalog payload).
 */
export function resolveMosukUiMcpPackageRoot(): string | null {
  const candidates = [
    path.resolve(process.cwd(), '..', 'packages', 'mcp', 'dist'),
    path.resolve(process.cwd(), 'packages', 'mcp', 'dist'),
  ];

  for (const root of candidates) {
    if (fs.existsSync(path.join(root, 'package.json'))) {
      return root;
    }
  }

  try {
    return path.dirname(require.resolve('@mosuk/ui-mcp/package.json'));
  } catch {
    return null;
  }
}

/** Generated agent docs folder inside @mosuk/ui-mcp. */
export function resolveMosukUiDocsDir(): string | null {
  const root = resolveMosukUiMcpPackageRoot();
  if (!root) {
    return null;
  }

  const docs = path.join(root, 'docs');
  return fs.existsSync(docs) ? docs : docs;
}
