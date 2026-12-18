'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';

export default function PageAgentsThemingClient() {
  return (
    <AgentsDocPage
      title='Theming'
      description='CSS и primary для агентов. Для людей — Handbook Styling (/overview/handbook/styling).'
      sections={[
        {
          id: 'css',
          heading: 'Import',
          body: '@import "@mosuk/ui"; в CSS приложения первым. Слои: properties, theme, base, mosuk-ui, components, utilities.',
        },
        {
          id: 'primary',
          heading: 'Primary',
          body: 'Опционально задай --color-primary-50 … --color-primary-900 в :root сразу после импорта.',
        },
        {
          id: 'handbook',
          heading: 'Handbook',
          body: 'Глубина токенов, dark, host и className — /overview/handbook/styling. Composition children — /overview/handbook/composition.',
        },
      ]}
    />
  );
}
