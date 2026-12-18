import type { ApiItem } from '@/shared/app/components/Api';

export const PageChipApiConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'span')",
    defaultValue: "'span'",
    description: 'Тег или компонент, в который рендерится Chip.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент, который задаёт as.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    description:
      'Высота chip в шагах spacing (n × 0.25rem). Пишется в --chip-size-prop и data-size.',
  },
  {
    name: 'format',
    typeSummary: 'union',
    type: "'button' | 'icon'",
    defaultValue: "'button'",
    description:
      'Форма: button - текстовая метка, icon - квадрат 1×1 для иконки.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'ghost'",
    defaultValue: "'primary'",
    description: 'Визуальный стиль поверхности chip.',
  },
  {
    name: 'color',
    typeSummary: 'union',
    type: "'accent' | 'default' | 'success' | 'warning' | 'danger'",
    defaultValue: "'accent'",
    description: 'Цветовой тон chip.',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'none' | 'shimmer'",
    defaultValue: "'none'",
    description: 'Декоративная анимация. shimmer - бегущий блик.',
  },
  {
    name: 'type',
    typeSummary: 'union',
    type: "'button' | 'submit' | 'reset'",
    defaultValue: "'button'",
    description: "Нативный type, только при as='button'.",
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает взаимодействие и ставит data-disabled.',
  },
  {
    name: 'isLoading',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Состояние загрузки. Блокирует взаимодействие.',
  },
  {
    name: 'isActive',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Активное состояние выбора. Ставит data-active.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы корня.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подпись или иконка внутри chip.',
  },
];
