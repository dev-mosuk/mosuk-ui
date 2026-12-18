import type { ApiItem } from '@/shared/app/components/Api';

export const PageCardApiConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент корня. Стили карточки сохраняются.',
  },
  {
    name: 'variant',
    typeSummary: 'enum',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    defaultValue: "'primary'",
    description:
      'Поверхность: primary - белый фон и тень, secondary / tertiary - серые плоскости, outline - только обводка, ghost - без фона и тени.',
  },
  {
    name: 'press',
    typeSummary: 'enum',
    type: "'none' | 'scale' | 'highlight' | 'ripple' | false",
    defaultValue: "'none'",
    description:
      'Отклик при нажатии. false эквивалентен none. ripple пишет координаты в --press-x / --press-y.',
  },
  {
    name: 'animation',
    typeSummary: 'enum',
    type: "'none' | 'shimmer'",
    defaultValue: "'none'",
    description: 'Декоративная анимация поверхности. shimmer - бегущий блик.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description:
      'Отключённое состояние: opacity и pointer-events. На as=button ставит disabled.',
  },
  {
    name: 'Card.Header',
    typeSummary: 'compound',
    type: 'polymorphic div',
    description:
      'Опциональный helper: flex-колонка внутри оболочки. Заголовок и текст кладите сами (Typography и т.д.).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы (в т.ч. ширина).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое карточки - любой JSX.',
  },
];
