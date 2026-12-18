import {
  catalogKinds,
  findCatalogEntry,
  suggestSlugs,
} from '@/shared/mcp/data/catalog';
import { mcpError, mcpText } from '@/shared/mcp/lib/result';
import { registerMcpTool } from '@/shared/mcp/lib/tool';
import {
  componentGuideMeta,
  readComponentGuide,
} from '@/shared/mcp/utilities/component-guide/read';
import { hasComponentGuide } from '@/shared/mcp/utilities/component-guide/paths';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerGetComponentGuide(server: McpServer): void {
  registerMcpTool(
    server,
    'get_component_guide',
    {
      title: 'Get component agent guide',
      description:
        'Prose workflow for a mosuk-ui feature: назначение, анатомия, как собрать, anti-patterns.',
      inputSchema: {
        kind: z.enum(catalogKinds),
        slug: z.string().describe('Hyphenated feature slug, e.g. button'),
      },
    },
    async ({ kind, slug }) => {
      const normalized = slug.toLowerCase();
      const entry = findCatalogEntry(kind, normalized);

      if (!entry && !hasComponentGuide(kind, normalized)) {
        return mcpError({
          error: `Slug "${slug}" not found in ${kind}.`,
          suggestions: suggestSlugs(kind, normalized),
          next: 'Retry get_component_guide or list_components.',
        });
      }

      const markdown = readComponentGuide(kind, normalized);

      if (!markdown) {
        return mcpError({
          error: `Agent guide missing for ${kind}/${normalized}.`,
          next: 'Use get_component_docs when dist/docs is available.',
        });
      }

      const meta = componentGuideMeta(kind, normalized);

      return mcpText(markdown, {
        kind,
        slug: normalized,
        importPath: entry?.importPath ?? `mosuk-ui/${kind}/${normalized}`,
        ...meta,
        next: 'get_component_docs for full Props and Example tables.',
      });
    },
  );
}
