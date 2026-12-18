import fs from 'node:fs';
import path from 'node:path';

import { catalogKinds } from '@/mcp/data/catalog';
import { resolveDocsDir, resolvePackageRoot } from '@/mcp/lib/paths';

const EXACT = new Set([
  'llms.txt',
  'llms-components.txt',
  'llms-full.txt',
  'AGENTS.md',
  'agents.md',
  'DESIGN.md',
  'design.md',
  'COMPOSITION.md',
  'composition.md',
]);

/**
 * Read agent docs from the published package (dist/docs + root contract files).
 */
export class MosukUiDocsReadUtility {
  static allowed(relPath: string): boolean {
    if (EXACT.has(relPath)) {
      return true;
    }

    if (
      (relPath.startsWith('recipes/') ||
        relPath.startsWith('guides/') ||
        relPath.startsWith('docs/recipes/') ||
        relPath.startsWith('docs/guides/')) &&
      relPath.endsWith('.md')
    ) {
      return true;
    }

    const match = relPath.match(/^docs\/([a-z-]+)\/([a-z0-9-]+)\.md$/);
    if (match) {
      return (catalogKinds as readonly string[]).includes(match[1]);
    }

    const bare = relPath.match(/^([a-z-]+)\/([a-z0-9-]+)\.md$/);
    if (bare) {
      return (catalogKinds as readonly string[]).includes(bare[1]);
    }

    return false;
  }

  static index(relPath: string): string | null {
    const normalized = relPath.replace(/^\//, '').replace(/\\/g, '/');

    if (
      normalized.includes('..') ||
      normalized.includes('\0') ||
      !this.allowed(normalized)
    ) {
      return null;
    }

    const root = resolvePackageRoot();
    const docsDir = resolveDocsDir();

    if (
      normalized === 'AGENTS.md' ||
      normalized === 'agents.md' ||
      normalized === 'DESIGN.md' ||
      normalized === 'design.md' ||
      normalized === 'COMPOSITION.md' ||
      normalized === 'composition.md'
    ) {
      const name =
        normalized.toLowerCase() === 'agents.md'
          ? 'AGENTS.md'
          : normalized.toLowerCase() === 'design.md'
            ? 'DESIGN.md'
            : normalized.toLowerCase() === 'composition.md'
              ? 'COMPOSITION.md'
              : normalized;
      const file = path.join(root, name);
      if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        return fs.readFileSync(file, 'utf8');
      }

      const guideFallback = path.join(
        docsDir,
        'guides',
        name === 'AGENTS.md' ? 'package-agents.md' : name.toLowerCase(),
      );
      if (fs.existsSync(guideFallback)) {
        return fs.readFileSync(guideFallback, 'utf8');
      }

      return null;
    }

    if (!fs.existsSync(docsDir)) {
      return null;
    }

    const withoutDocsPrefix = normalized.startsWith('docs/')
      ? normalized.slice('docs/'.length)
      : normalized;

    const candidates = [
      path.join(docsDir, withoutDocsPrefix),
      path.join(docsDir, normalized),
      path.join(root, withoutDocsPrefix),
    ];

    for (const file of candidates) {
      if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        return fs.readFileSync(file, 'utf8');
      }
    }

    return null;
  }

  static featureMarkdown(kind: string, slug: string): string | null {
    return this.index(`docs/${kind}/${slug}.md`);
  }

  static rootFile(name: string): string | null {
    const file = path.join(resolvePackageRoot(), name);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      return null;
    }
    return fs.readFileSync(file, 'utf8');
  }
}
