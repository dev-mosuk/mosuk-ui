'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';

export default function PageAgentsLlmsTxtClient() {
  return (
    <AgentsDocPage
      title='LLMs.txt'
      description='Сырые оглавления генерируются в @mosuk/ui/dist/docs при build и отдаются с docs-сайта.'
      sections={[
        {
          id: 'urls',
          heading: 'URL',
          body: 'https://ui.mosuk.ru/overview/llms.txt и https://ui.mosuk.ru/overview/llms-components.txt (корневые /llms.txt редиректят сюда). Источник: dist/docs/llms.txt после npm run build в kit.',
        },
        {
          id: 'agents',
          heading: 'С AGENTS.md',
          body: 'В установленном пакете сначала читай AGENTS.md, затем docs/llms.txt и docs/components/<slug>.md.',
        },
      ]}
    />
  );
}
