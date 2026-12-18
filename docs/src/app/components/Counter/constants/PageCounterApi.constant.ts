import type { ApiItem } from '@/shared/app/components/Api';

export const PageCounterApiRootConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'number',
    type: 'number',
    description:
      'Число для отображения. Формат ru-RU. Children не поддерживаются.',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'count' | 'flip'",
    defaultValue: "'count'",
    description: 'count - tween числа, flip - переворот разрядов.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'span')",
    defaultValue: "'span'",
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
];
