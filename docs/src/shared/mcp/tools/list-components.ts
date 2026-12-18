import { catalog, catalogKinds } from '@/shared/mcp/data/catalog';
import { registerMcpTool } from '@/shared/mcp/lib/tool';
import { mcpText } from '@/shared/mcp/lib/result';
import { hasComponentGuide } from '@/shared/mcp/utilities/component-guide/paths';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerListComponents(server: McpServer): void {
  registerMcpTool(
    server,
    'list_components',
    {
      title: 'List components',
      description:
        'List mosuk-ui catalog entries (slug, importPath, docsUrl, pageUrl). Optional kind filter.',
      inputSchema: {
        kind: z
          .enum(catalogKinds)
          .optional()
          .describe(
            'Optional filter: components | blocks | hooks | providers | services',
          ),
      },
    },
    async ({ kind }) => {
      const items = kind
        ? catalog.filter((entry) => entry.kind === kind)
        : catalog;

      const payload = {
        count: items.length,
        items: items.map((entry) => ({
          kind: entry.kind,
          slug: entry.slug,
          importPath: entry.importPath,
          docsUrl: entry.docsUrl,
          pageUrl: entry.pageUrl,
          hasAgentGuide: hasComponentGuide(entry.kind, entry.slug),
        })),
      };

      return mcpText(JSON.stringify(payload, null, 2), payload);
    },
  );
}
