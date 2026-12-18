import type { ApiItem } from '@/shared/app/components/Api';

export const PageSectionApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'section')",
    defaultValue: "'section'",
    description: 'Тег или компонент корня.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref | undefined',
    description: 'Ref на DOM-элемент или компонент as.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое секции.',
  },
];
