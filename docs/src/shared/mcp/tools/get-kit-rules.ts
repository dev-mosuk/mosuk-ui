import {
  getKitRules,
  kitRuleTopics,
  kitRulesMarkdown,
} from '@/shared/mcp/data/kit-rules';
import { mcpText } from '@/shared/mcp/lib/result';
import { registerMcpTool } from '@/shared/mcp/lib/tool';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerGetKitRules(server: McpServer): void {
  registerMcpTool(
    server,
    'get_kit_rules',
    {
      title: 'Get kit rules',
      description:
        'mosuk-ui contract: imports, is*/has*/can* props, providers, composition. Not Next.js project structure.',
      inputSchema: {
        topic: z
          .enum(kitRuleTopics)
          .optional()
          .describe('imports | props | providers | composition | all'),
      },
    },
    async ({ topic = 'all' }) => {
      const payload = getKitRules(topic);

      return mcpText(kitRulesMarkdown(topic), payload);
    },
  );
}
