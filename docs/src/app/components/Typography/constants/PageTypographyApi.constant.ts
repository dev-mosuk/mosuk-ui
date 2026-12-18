import type { ApiItem } from '@/shared/app/components/Api';

export const PageTypographyApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType | undefined',
    description: 'Тег или компонент. По умолчанию из type (h1-h6 / p / small).',
  },
  {
    name: 'type',
    typeSummary: 'union',
    type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p1' | 'p2' | 'p3' | 'p4' | 'p5' | 'p6'",
    defaultValue: "'p2'",
    description: 'Визуальный и семантический масштаб текста.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'red' | 'green' | 'blue' | 'orange' | 'yellow'",
    defaultValue: "'secondary'",
    description: 'Цветовой вариант текста.',
  },
  {
    name: 'align',
    typeSummary: 'union',
    type: "'start' | 'center' | 'end' | 'justify'",
    defaultValue: "'start'",
    description: 'Выравнивание текста.',
  },
  {
    name: 'weight',
    typeSummary: 'union',
    type: "'light' | 'normal' | 'medium' | 'semibold' | 'bold'",
    description: 'Начертание шрифта.',
  },
  {
    name: 'lineHeight',
    typeSummary: 'union',
    type: "'none' | 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose'",
    description: 'Межстрочный интервал (data-leading).',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'none' | 'shimmer'",
    defaultValue: "'none'",
    description: 'Анимация текста.',
  },
  {
    name: 'press',
    typeSummary: 'union',
    type: "'none' | 'scale' | 'highlight' | 'ripple' | false",
    defaultValue: "'none'",
    description: 'Эффект нажатия. false = none.',
  },
  {
    name: 'isMuted',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Приглушает текст (opacity 50%).',
  },
  {
    name: 'isTruncate',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Однострочный ellipsis.',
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
    description: 'Текстовое содержимое.',
  },
];
