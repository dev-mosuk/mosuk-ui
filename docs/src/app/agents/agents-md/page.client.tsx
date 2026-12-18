'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';

export default function PageAgentsMdClient() {
  return (
    <AgentsDocPage
      title='AGENTS.md'
      description='Корневой AGENTS.md пакета копируется в dist/ при build и лежит в npm рядом с docs/.'
      sections={[
        {
          id: 'where',
          heading: 'Где лежит',
          body: 'Source: mosuk-ui/AGENTS.md. После install: node_modules/mosuk-ui/AGENTS.md. Не путать с mosuk-ui/.cursor/agents.md (только разработка кита).',
        },
        {
          id: 'mcp',
          heading: 'Через MCP',
          body: 'get_docs path AGENTS.md (локальный контракт на MCP host) или читай файл из установленного пакета.',
        },
      ]}
    />
  );
}
