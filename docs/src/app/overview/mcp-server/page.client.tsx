'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';
import dedent from 'dedent';

export default function PageAgentsMcpServerClient() {
  const mcpJson = dedent`
    {
      "mcpServers": {
        "mosuk-ui": {
          "url": "https://ui.mosuk.ru/api/mcp"
        }
      }
    }
  `;

  return (
    <AgentsDocPage
      title='MCP Server'
      description='Streamable HTTP MCP для пакета mosuk-ui. Endpoint: https://ui.mosuk.ru/api/mcp (local: http://localhost:4091/api/mcp).'
      sections={[
        {
          id: 'setup',
          heading: 'Подключение',
          body: 'Добавьте сервер mosuk-ui в конфиг MCP клиента. Docs-сайт отдаёт tools из этого Next route; источник markdown — mosuk-ui/dist/docs.',
          code: { language: 'json', code: mcpJson },
        },
        {
          id: 'tools',
          heading: 'Tools',
          body: 'list_components, get_component, get_component_guide, get_component_docs, get_docs, get_kit_rules, get_overview. Docs читаются с filesystem пакета, не с пустых HTTP stub URL.',
        },
      ]}
    />
  );
}
