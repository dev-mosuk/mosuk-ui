'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';

export default function PageAgentsDesignMdClient() {
  return (
    <AgentsDocPage
      title='DESIGN.md'
      description='Токены и визуальный контракт. Source of truth — @mosuk/ui/DESIGN.md и COMPOSITION.md в npm.'
      sections={[
        {
          id: 'where',
          heading: 'Где лежит',
          body: 'node_modules/@mosuk/ui/DESIGN.md и node_modules/@mosuk/ui/COMPOSITION.md. Docs-сайт не хранит копии.',
        },
        {
          id: 'mcp',
          heading: 'Как читать',
          body: 'get_docs с path DESIGN.md или COMPOSITION.md. Не выдумывай палитру поверх токенов primary.',
        },
      ]}
    />
  );
}
