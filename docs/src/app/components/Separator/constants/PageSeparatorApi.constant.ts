import type { ApiItem } from '@/shared/app/components/Api';

export const PageSeparatorApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'hr')",
    defaultValue: "'hr'",
    description: 'Тег или компонент корня.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref | undefined',
    description: 'Ref на DOM-элемент или компонент as.',
  },
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Ориентация разделителя.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary'",
    defaultValue: "'primary'",
    description: 'Контраст линии: primary заметнее, secondary мягче.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень.',
  },
];
