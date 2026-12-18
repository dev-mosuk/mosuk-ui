import fs from 'node:fs';

import { resolveThemeCssPath } from '@/mcp/lib/paths';
import { mcpError, mcpText } from '@/mcp/lib/result';
import { registerMcpTool } from '@/mcp/lib/tool';
import { truncateText } from '@/mcp/lib/truncate';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerGetThemeVariables(server: McpServer): void {
  registerMcpTool(
    server,
    'get_theme_variables',
    {
      title: 'Get theme variables',
      description:
        'Theme tokens from mosuk-ui styles (colors, radius, spacing, type). Not per-component CSS.',
      inputSchema: {
        filter: z
          .string()
          .optional()
          .describe('Optional substring filter, e.g. color-zinc or radius'),
      },
    },
    async ({ filter }) => {
      const file = resolveThemeCssPath();

      if (!fs.existsSync(file)) {
        return mcpError({
          error: 'Theme CSS missing in package (styles/theme/tailwindcss/style.css).',
          next: 'Rebuild mosuk-ui so styles are copied into dist.',
        });
      }

      let body = fs.readFileSync(file, 'utf8');
      const needle = filter?.trim();

      if (needle) {
        const lines = body.split('\n').filter((line) => {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
            return false;
          }
          return trimmed.toLowerCase().includes(needle.toLowerCase());
        });
        body = lines.join('\n');
      }

      if (!body.trim()) {
        return mcpError({
          error: needle
            ? `No theme lines matched filter "${needle}".`
            : 'Theme CSS is empty.',
        });
      }

      const { text, truncated } = truncateText(
        `# Theme variables\n\nSource: styles/theme/tailwindcss/style.css\n\n\`\`\`css\n${body.trim()}\n\`\`\`\n`,
      );

      return mcpText(text, {
        filter: needle ?? null,
        truncated,
        source: 'styles/theme/tailwindcss/style.css',
      });
    },
  );
}
