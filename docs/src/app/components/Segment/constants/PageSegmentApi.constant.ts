import type { ApiItem } from '@/shared/app/components/Api';

export const PageSegmentApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег корня Segment. В шапке часто as=nav.',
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
    defaultValue: '8',
    description:
      'Высота кнопок в шагах spacing (n × 0.25rem). Уходит в Segment context и наследуется Segment.Button.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    defaultValue: "'primary'",
    description: 'Стиль трека и indicator.',
  },
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Ось индикатора и раскладки кнопок.',
  },
  {
    name: 'activateOnFocus',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Активировать пункт при фокусе (Base UI Tabs.List).',
  },
  {
    name: 'loopFocus',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Зациклить фокус по кнопкам (Base UI Tabs.List).',
  },
  {
    name: 'value',
    typeSummary: 'union',
    type: 'any | null',
    description: 'Активное значение. Совпадает с value у Segment.Button.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'union',
    type: 'any | null',
    description: 'Начальное значение в uncontrolled-режиме.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(value: any) => void',
    description: 'Смена активного значения. Аргумент - value нажатой кнопки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы корня. Часто w-fit и высота ряда.',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description: 'Инлайн-стили корня Tabs.List.',
  },
  {
    name: 'onClickCapture',
    typeSummary: 'function',
    type: 'MouseEventHandler<any>',
    description: 'Capture-фаза клика для scroll overflow-опций.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Segment.Button, Segment.Separator, Segment.Indicator.',
  },
];

export const PageSegmentApiButtonConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'union',
    type: 'any',
    description: 'Значение кнопки. При клике уходит в onChange корня.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'button')",
    defaultValue: "'button'",
    description: 'Тег кнопки. Для ссылки передают as={Link}.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключить кнопку (Button.isDisabled).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы кнопки. Часто button-8 и group/button.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Иконка и подпись пункта.',
  },
  {
    name: '...Button.Props',
    typeSummary: 'props',
    type: 'Button.Props',
    description:
      'Наследует Button: size берётся из Segment (default 8), иначе из пропа кнопки; variant (Ghost), press (None) и остальные.',
  },
];

export const PageSegmentApiIndicatorConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'figure')",
    defaultValue: "'figure'",
    description: 'Тег подложки активного пункта (рендер через Button).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы indicator.',
  },
  {
    name: '...Button.Props',
    typeSummary: 'props',
    type: 'Button.Props<C>',
    description: 'Indicator наследует Button.Props (default as figure).',
  },
];

export const PageSegmentApiSeparatorConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Опциональные классы разделителя.',
  },
  {
    name: '…HTMLAttributes',
    typeSummary: 'props',
    type: 'HTMLAttributes<HTMLSpanElement>',
    description: 'Атрибуты span, кроме className и children.',
  },
];
