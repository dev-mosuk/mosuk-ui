import { MosukUiDocsReadUtility } from '@/mcp/lib/docs-read';
import { resolveDocsDir, resolvePackageRoot } from '@/mcp/lib/paths';
import { mcpError, mcpText } from '@/mcp/lib/result';
import { registerMcpTool } from '@/mcp/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import fs from 'node:fs';
import path from 'node:path';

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
      const candidates = [
        path.join(resolveDocsDir(), 'guides', 'overview.md'),
        path.join(resolvePackageRoot(), 'mcp', 'content-overview.md'),
      ];

      for (const file of candidates) {
        if (fs.existsSync(/* turbopackIgnore: true */ file)) {
          return mcpText(
            fs.readFileSync(/* turbopackIgnore: true */ file, 'utf8'),
            { topic: 'overview' },
          );
        }
      }

      const agents = MosukUiDocsReadUtility.rootFile('AGENTS.md');
      if (agents) {
        return mcpText(agents, { topic: 'overview', source: 'AGENTS.md' });
      }

      return mcpError({ error: 'overview.md is missing in this package build.' });
    },
  );
}
