import fs from 'node:fs';
import path from 'node:path';

import { catalogKinds } from '@/shared/mcp/data/catalog';
import { resolveMosukUiDocsDir } from '@/shared/mcp/lib/paths';

const EXACT = new Set([
  'llms.txt',
  'llms-components.txt',
  'llms-full.txt',
  'AGENTS.md',
  'agents.md',
]);

/**
 * Read agent docs from mosuk-ui/dist/docs (filesystem). No HTTP fetch.
 */
export class MosukUiDocsReadUtility {
  static allowed(relPath: string): boolean {
    if (EXACT.has(relPath)) {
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

    const docsDir = resolveMosukUiDocsDir();
    if (!docsDir || !fs.existsSync(docsDir)) {
      return null;
    }

    const withoutDocsPrefix = normalized.startsWith('docs/')
      ? normalized.slice('docs/'.length)
      : normalized;

    const candidates = [
      path.join(docsDir, withoutDocsPrefix),
      path.join(docsDir, normalized),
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
}
