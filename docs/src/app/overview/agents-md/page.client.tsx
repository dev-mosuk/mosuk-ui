'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';

export default function PageAgentsMdClient() {
  return (
    <AgentsDocPage
      title='AGENTS.md'
      description='Контракт пакета. Source of truth — @mosuk/ui/AGENTS.md в npm; docs-сайт только читает его.'
      sections={[
        {
          id: 'where',
          heading: 'Где лежит',
          body: 'Source: packages/react/AGENTS.md. После install: node_modules/@mosuk/ui/AGENTS.md. Не путать с .cursor/agents.md (только разработка кита).',
        },
        {
          id: 'mcp',
          heading: 'Через MCP',
          body: 'get_docs path AGENTS.md — тот же файл из установленного пакета.',
        },
      ]}
    />
  );
}
