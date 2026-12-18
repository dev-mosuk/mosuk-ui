import type { ApiItem } from '@/shared/app/components/Api';

export const PageThemeApiRootConstants: ApiItem[] = [
  {
    name: 'theme',
    typeSummary: 'union',
    type: "'light' | 'dark'",
    description: 'Текущая тема из ThemeProvider.',
  },
  {
    name: 'setTheme',
    typeSummary: 'function',
    type: "(theme: 'light' | 'dark') => void",
    description:
      'Сохраняет тему в localStorage и обновляет состояние провайдера.',
  },
];

export const PageThemeApiEnumConstants: ApiItem[] = [
  {
    name: 'light',
    typeSummary: 'string',
    type: "'light'",
    description: 'Светлая тема. Theme.Light / useTheme.ENUMS.Theme.Light.',
  },
  {
    name: 'dark',
    typeSummary: 'string',
    type: "'dark'",
    description: 'Тёмная тема. Theme.Dark / useTheme.ENUMS.Theme.Dark.',
  },
];
