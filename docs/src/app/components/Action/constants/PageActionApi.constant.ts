import type { ApiItem } from '@/shared/app/components/Api';

export const PageActionApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'div\')',
    defaultValue: '\'div\'',
    description: 'Тег или компонент корня.',
  },
  {
    name: 'animation',
    typeSummary: 'enum',
    type: '\'none\' | \'shimmer\'',
    defaultValue: '\'none\'',
    description: 'Декоративная анимация. shimmer - бегущий блик.',
  },
  {
    name: 'press',
    typeSummary: 'enum',
    type: '\'none\' | \'scale\' | \'highlight\' | \'ripple\' | false',
    defaultValue: '\'none\'',
    description: 'Отклик при нажатии. false эквивалентен none.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Блокирует взаимодействие. На button ставит disabled, иначе aria-disabled.',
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
    description: 'Содержимое поверхности.',
  },
];
