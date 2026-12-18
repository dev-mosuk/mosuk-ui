import type { ApiItem } from '@/shared/app/components/Api';

export const PageHintApiConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'p')",
    defaultValue: "'p'",
    description: 'Тег или компонент корня. Стили Hint сохраняются.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент, который задаёт as.',
  },
  {
    name: 'variant',
    typeSummary: 'enum',
    type: "'primary' | 'secondary' | 'tertiary' | 'red' | 'green' | 'blue' | 'orange' | 'yellow'",
    defaultValue: "'secondary'",
    description: 'Цветовой вариант текста и SVG-иконки (currentColor).',
  },
  {
    name: 'animation',
    typeSummary: 'enum',
    type: "'none' | 'shimmer'",
    defaultValue: "'none'",
    description: 'Декоративная анимация. shimmer - бегущий блик.',
  },
  {
    name: 'press',
    typeSummary: 'enum',
    type: "'none' | 'scale' | 'highlight' | 'ripple' | false",
    defaultValue: "'none'",
    description:
      'Отклик при нажатии. false эквивалентен none. ripple пишет --press-x / --press-y.',
  },
  {
    name: 'onPointerDown',
    typeSummary: 'function',
    type: 'PointerEventHandler',
    description: 'Колбек pointerdown. Для ripple kit пишет координаты, затем вызывает handler.',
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
    description: 'SVG и/или текст. Иконка не подставляется автоматически.',
  },
];
