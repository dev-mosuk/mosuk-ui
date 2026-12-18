'use client';

import { AgentsDocPage } from '@/shared/app/components/AgentsDocPage';

export default function PageAgentsThemingClient() {
  return (
    <AgentsDocPage
      title='Theming'
      description='Подключение CSS и primary scale. Детали — README пакета и overview/quick-start.'
      sections={[
        {
          id: 'css',
          heading: 'Import',
          body: '@import "mosuk-ui"; в CSS приложения первым. Слои: properties, theme, base, mosuk-ui, components, utilities.',
        },
        {
          id: 'primary',
          heading: 'Primary',
          body: 'Опционально задай --color-primary-50 … --color-primary-900 в :root сразу после импорта.',
        },
      ]}
    />
  );
}
