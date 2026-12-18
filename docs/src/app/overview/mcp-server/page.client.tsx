'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';
import dedent from 'dedent';

export default function PageAgentsMcpServerClient() {
  const mcpStdioJson = dedent`
    {
      "mcpServers": {
        "@mosuk/ui": {
          "command": "npx",
          "args": ["-y", "@mosuk/ui-mcp@latest"]
        }
      }
    }
  `;

  const mcpHttpJson = dedent`
    {
      "mcpServers": {
        "@mosuk/ui": {
          "url": "https://ui.mosuk.ru/api/mcp"
        }
      }
    }
  `;

  return (
    <AgentsDocPage
      title='MCP Server'
      description='Отдельный пакет @mosuk/ui-mcp: stdio bin и HTTP на docs-сайте используют один и тот же createMosukUiMcpServer.'
      sections={[
        {
          id: 'stdio',
          heading: 'Install in Cursor (stdio)',
          body: 'Рекомендуемый путь для агента в чужом репозитории. Сервер из @mosuk/ui-mcp несёт docs, source snapshots, styles и theme — без установки UI-кита в проект только ради MCP.',
          code: { language: 'json', code: mcpStdioJson },
        },
        {
          id: 'http',
          heading: 'HTTP transport',
          body: 'Тот же каталог tools через Streamable HTTP. Production: https://ui.mosuk.ru/api/mcp. Local: http://localhost:4091/api/mcp. Route только оборачивает createMosukUiMcpServer из @mosuk/ui-mcp.',
          code: { language: 'json', code: mcpHttpJson },
        },
        {
          id: 'tools',
          heading: 'Tools',
          body: 'list_components, get_component, get_component_guide, get_component_docs, get_component_source, get_component_styles, get_theme_variables, get_docs, get_kit_rules, get_overview.',
        },
      ]}
    />
  );
}
