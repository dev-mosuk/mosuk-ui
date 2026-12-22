import { MosukUiDocsReadUtility } from '@/lib/docs-read';
import { mcpError, mcpText } from '@/lib/result';
import { registerMcpTool } from '@/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

const suggestions = [
  'AGENTS.md',
  'DESIGN.md',
  'COMPOSITION.md',
  'llms.txt',
  'llms-components.txt',
  'docs/components/button.md',
  'recipes/app-shell.md',
  'recipes/field.md',
  'recipes/row.md',
  'recipes/toolbar.md',
  'recipes/empty.md',
];

export function registerGetDocs(server: McpServer): void {
  registerMcpTool(
    server,
    'get_docs',
    {
      title: 'Get docs',
      description:
        'AGENTS.md, DESIGN.md, COMPOSITION.md, llms*.txt, feature markdown, or recipes from the installed @mosuk/ui package.',
      inputSchema: {
        path: z
          .string()
          .describe(
            'AGENTS.md, DESIGN.md, COMPOSITION.md, or docs/components/button.md.',
          ),
      },
    },
    async ({ path: relPath }) => {
      const normalized = relPath.replace(/^\//, '').replace(/\.\./g, '');

      if (
        normalized === 'llms-patterns.txt' ||
        normalized.startsWith('overview/')
      ) {
        return mcpError({
          error: 'App structure is not served by @mosuk/ui.',
          next: 'Page folders and screen classNames are the next-js MCP.',
        });
      }

      const text = MosukUiDocsReadUtility.index(normalized);

      if (!text) {
        return mcpError({
          error: `File not allowed or not found: ${normalized}`,
          suggestions,
        });
      }

      return mcpText(text, { path: normalized, bytes: text.length });
    },
  );
}
