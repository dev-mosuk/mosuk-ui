import type { ApiItem } from '@/shared/app/components/Api';

export const PageYandexMapApiConstants: ApiItem[] = [
  {
    name: 'apiKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ JS API Яндекс Карт.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Дерево с YandexMap.',
  },
];
