import type { ApiItem } from '@/shared/app/components/Api';

export const PageArticleApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'article\')',
    defaultValue: '\'article\'',
    description: 'Тег или компонент корня.',
  },
  {
    name: 'orientation',
    typeSummary: 'enum',
    type: '\'horizontal\' | \'vertical\'',
    defaultValue: '\'horizontal\'',
    description: 'Направление раскладки детей.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Помечает статью недоступной через aria-disabled.',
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
    description: 'Заголовок, текст и другие узлы.',
  },
];
