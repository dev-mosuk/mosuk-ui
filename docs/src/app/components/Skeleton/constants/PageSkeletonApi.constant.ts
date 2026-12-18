import type { ApiItem } from '@/shared/app/components/Api';

export const PageSkeletonApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент корня.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref | undefined',
    description: 'Ref на DOM-элемент или компонент as.',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'shimmer' | 'pulse'",
    defaultValue: "'shimmer'",
    description: 'Анимация: shimmer - полоса, pulse - opacity.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary'",
    defaultValue: "'primary'",
    description: 'Контраст поверхности: primary мягче, secondary заметнее.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Размер и форма заглушки (w/h/rounded).',
  },
];
