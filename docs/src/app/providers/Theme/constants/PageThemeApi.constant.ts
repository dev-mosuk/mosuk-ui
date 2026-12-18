import type { ApiItem } from '@/shared/app/components/Api';

export const PageThemeApiRootConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Дерево приложения внутри провайдера.',
  },
  {
    name: 'storageKey',
    typeSummary: 'string',
    type: 'string | undefined',
    defaultValue: "'mosuk-ui-theme'",
    description: 'Ключ localStorage для сохранения темы.',
  },
  {
    name: 'defaultTheme',
    typeSummary: 'union',
    type: "'light' | 'dark'",
    defaultValue: "'light'",
    description:
      'Fallback, если нет записи в storage и нельзя прочитать prefers-color-scheme.',
  },
];

export const PageThemeApiEnumConstants: ApiItem[] = [
  {
    name: 'light',
    typeSummary: 'string',
    type: "'light'",
    description: 'Светлая тема. Theme.Light / ThemeProvider.ENUMS.Theme.Light.',
  },
  {
    name: 'dark',
    typeSummary: 'string',
    type: "'dark'",
    description: 'Тёмная тема. Theme.Dark / ThemeProvider.ENUMS.Theme.Dark.',
  },
];
