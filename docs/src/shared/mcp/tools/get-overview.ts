import { mosukUiContentDir } from '@/shared/mcp/content/directory';
import { McpContentReadUtility } from '@/shared/mcp/lib/content-read';
import { mcpError, mcpText } from '@/shared/mcp/lib/result';
import { registerMcpTool } from '@/shared/mcp/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export function registerGetOverview(server: McpServer): void {
  registerMcpTool(
    server,
    'get_overview',
    {
      title: 'Get overview',
      description:
        'Install/sync overview for mosuk-ui: catalog, guides, rules, fallback without MCP.',
    },
    async () => {
      const body = McpContentReadUtility.index(mosukUiContentDir(), 'overview');

      if (!body) {
        return mcpError({ error: 'overview.md is missing on this host.' });
      }

      return mcpText(body, { topic: 'overview' });
    },
  );
}
