import fs from 'node:fs';

import {
  catalogKinds,
  findCatalogEntry,
  suggestSlugs,
} from '@/shared/mcp/data/catalog';
import { MosukUiDocsReadUtility } from '@/shared/mcp/lib/docs-read';
import { resolveMosukUiDocsDir } from '@/shared/mcp/lib/paths';
import { mcpError, mcpText } from '@/shared/mcp/lib/result';
import { registerMcpTool } from '@/shared/mcp/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerGetComponentDocs(server: McpServer): void {
  registerMcpTool(
    server,
    'get_component_docs',
    {
      title: 'Get component docs',
      description:
        'Markdown docs for a mosuk-ui feature from mosuk-ui/dist/docs/{kind}/{slug}.md (filesystem).',
      inputSchema: {
        kind: z.enum(catalogKinds),
        slug: z.string().describe('Hyphenated feature slug, e.g. button'),
      },
    },
    async ({ kind, slug }) => {
      const entry = findCatalogEntry(kind, slug);

      if (!entry) {
        return mcpError({
          error: `Slug "${slug}" not found in ${kind}.`,
          suggestions: suggestSlugs(kind, slug),
          next: 'Retry get_component_docs with a suggestion.',
        });
      }

      const markdown = MosukUiDocsReadUtility.featureMarkdown(
        kind,
        entry.slug,
      );
      const docsDir = resolveMosukUiDocsDir();

      if (!markdown) {
        const text = [
          `# ${entry.slug}`,
          '',
          `Import: \`${entry.importPath}\``,
          `Page: ${entry.pageUrl}`,
          '',
          !docsDir || !fs.existsSync(docsDir)
            ? 'Docs folder missing: run `npm run build` in mosuk-ui (build-docs → dist/docs).'
            : `No markdown yet at dist/docs/${kind}/${entry.slug}.md. Feature docs still stub.`,
          '',
        ].join('\n');

        return mcpText(text, {
          ...entry,
          source: 'stub',
          docsDir,
        });
      }

      return mcpText(markdown, {
        ...entry,
        source: 'mosuk-ui/dist/docs',
      });
    },
  );
}
