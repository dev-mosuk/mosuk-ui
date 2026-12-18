import { catalog, catalogKinds } from '@/mcp/data/catalog';
import { resolveGuidesDir } from '@/mcp/lib/paths';
import { mcpText } from '@/mcp/lib/result';
import { registerMcpTool } from '@/mcp/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

function hasGuide(kind: string, slug: string): boolean {
  const file = path.join(resolveGuidesDir(), kind, `${slug}.md`);
  return fs.existsSync(file);
}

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
            'Optional filter: components | blocks | hooks | providers | services | layout',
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
          hasAgentGuide: hasGuide(entry.kind, entry.slug),
        })),
      };

      return mcpText(JSON.stringify(payload, null, 2), payload);
    },
  );
}
