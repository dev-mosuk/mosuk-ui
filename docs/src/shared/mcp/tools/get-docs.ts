import { mosukUiContentDir } from '@/shared/mcp/content/directory';
import { McpContentReadUtility } from '@/shared/mcp/lib/content-read';
import { MosukUiDocsReadUtility } from '@/shared/mcp/lib/docs-read';
import { mcpError, mcpText } from '@/shared/mcp/lib/result';
import { registerMcpTool } from '@/shared/mcp/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

const localKitIds = ['agents', 'design', 'composition'] as const;

const suggestions = [
  'AGENTS.md',
  'DESIGN.md',
  'COMPOSITION.md',
  'composition.md',
  'llms.txt',
  'llms-components.txt',
  'docs/components/button.md',
];

function requestBase(requested: string): string {
  const base = requested.split('/').filter(Boolean).pop() ?? requested;

  return base.toLowerCase();
}

function localKitId(requested: string): (typeof localKitIds)[number] | null {
  const base = requestBase(requested);
  const id = base.endsWith('.md') ? base.slice(0, -3) : base;
  const match = localKitIds.find((item) => item === id);

  return match ?? null;
}

function readLocalKitDoc(id: (typeof localKitIds)[number]): string | null {
  const names = McpContentReadUtility.list(mosukUiContentDir());
  const match = names.find((name) => name.toLowerCase() === id);

  if (!match) {
    return null;
  }

  return McpContentReadUtility.index(mosukUiContentDir(), match);
}

export function registerGetDocs(server: McpServer): void {
  registerMcpTool(
    server,
    'get_docs',
    {
      title: 'Get docs',
      description:
        'AGENTS.md, DESIGN.md, COMPOSITION.md (local contract) or feature markdown from mosuk-ui/dist/docs.',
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
          error: 'App structure is not served by mosuk-ui.',
          next: 'Page folders and screen classNames are the next-js MCP.',
        });
      }

      const kitId = localKitId(normalized);

      if (kitId) {
        const local = readLocalKitDoc(kitId);

        if (!local) {
          return mcpError({
            error: `Local kit file is missing: ${kitId}.md`,
          });
        }

        return mcpText(local, { path: normalized, bytes: local.length });
      }

      const text = MosukUiDocsReadUtility.index(normalized);

      if (!text) {
        return mcpError({
          error: `File not allowed or not found in dist/docs: ${normalized}`,
          suggestions,
        });
      }

      return mcpText(text, { path: normalized, bytes: text.length });
    },
  );
}
