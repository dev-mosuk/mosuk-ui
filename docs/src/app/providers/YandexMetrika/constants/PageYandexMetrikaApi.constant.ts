import type { ApiItem } from '@/shared/app/components/Api';

export const PageYandexMetrikaApiConstants: ApiItem[] = [
  {
    name: 'id',
    typeSummary: 'string',
    type: 'string',
    description: 'Номер счётчика Метрики.',
  },
  {
    name: 'settings',
    typeSummary: 'any',
    type: 'any',
    description: 'Опциональные настройки счётчика.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Дерево приложения.',
  },
];
