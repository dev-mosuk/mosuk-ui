import type { ApiItem } from '@/shared/app/components/Api';

export const PageToggleApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег корня Toggle. В шапке часто as=nav.',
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
      'Размер кнопок в шагах spacing. Попадает в Toggle context и data-size.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline'",
    defaultValue: "'primary'",
    description: 'Стиль indicator и активного текста.',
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
    description: 'Активное значение. Совпадает с value у Toggle.Button.',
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
    description:
      'Capture-фаза клика. После kit-скролла overflow-опций при необходимости.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Toggle.Button и Toggle.Indicator.',
  },
];

export const PageToggleApiButtonConstants: ApiItem[] = [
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
    description: 'Классы кнопки. Часто button-7 и group/button.',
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
      'Наследует Button: size (default 7), variant (Ghost), press (None) и остальные.',
  },
];

export const PageToggleApiIndicatorConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'span')",
    defaultValue: "'span'",
    description: 'Тег подложки активного пункта.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент индикатора.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Опциональные классы поверх токенов variant.',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description:
      'Мержится с --active-tab-* координатами, которые kit пишет для indicator.',
  },
];
