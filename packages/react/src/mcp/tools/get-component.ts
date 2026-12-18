import {
  catalogKinds,
  findCatalogEntry,
  suggestSlugs,
} from '@/mcp/data/catalog';
import { mcpError, mcpText } from '@/mcp/lib/result';
import { registerMcpTool } from '@/mcp/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerGetComponent(server: McpServer): void {
  registerMcpTool(
    server,
    'get_component',
    {
      title: 'Get component',
      description:
        'Import path and docs URL for a mosuk-ui feature slug. Does not describe Next.js project folders.',
      inputSchema: {
        kind: z.enum(catalogKinds),
        slug: z
          .string()
          .describe('URL slug like button or storage-local, not PascalCase'),
      },
    },
    async ({ kind, slug }) => {
      const entry = findCatalogEntry(kind, slug);

      if (!entry) {
        return mcpError({
          error: `Slug "${slug}" not found in ${kind}.`,
          validHint: 'Use a lowercase hyphenated slug from list_components.',
          suggestions: suggestSlugs(kind, slug),
          next: 'Retry get_component with a suggestion slug.',
        });
      }

      const payload = {
        ...entry,
        do: [
          `Import from ${entry.importPath}`,
          'Read agent workflow via get_component_guide',
          'Read props via get_component_docs',
          'Read source via get_component_source',
          'Read CSS via get_component_styles',
        ],
        forbidden: [
          'Copy kit sources into src/',
          'Invent import paths not in list_components',
        ],
      };

      return mcpText(JSON.stringify(payload, null, 2), payload);
    },
  );
}
