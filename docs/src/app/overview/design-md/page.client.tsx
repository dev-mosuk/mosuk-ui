'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';

export default function PageAgentsDesignMdClient() {
  return (
    <AgentsDocPage
      title='DESIGN.md'
      description='Токены и визуальный контракт kit. Полный текст — через MCP get_docs DESIGN.md.'
      sections={[
        {
          id: 'mcp',
          heading: 'Как читать',
          body: 'Вызови get_docs с path DESIGN.md или COMPOSITION.md. Не выдумывай палитру поверх токенов primary.',
        },
      ]}
    />
  );
}
