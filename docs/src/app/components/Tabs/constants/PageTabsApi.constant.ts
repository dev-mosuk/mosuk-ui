import type { ApiItem } from '@/shared/app/components/Api';

export const PageTabsApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент корня. Стили Tabs сохраняются.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '8',
    description: 'Размер Tabs.Header.Item (Button size).',
  },
  {
    name: 'variant',
    typeSummary: 'enum',
    type: "'primary' | 'secondary' | 'tertiary'",
    defaultValue: "'primary'",
    description: 'Визуальный вариант шапки. Tabs.ENUMS.Variant.',
  },
  {
    name: 'orientation',
    typeSummary: 'enum',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Ориентация списка и раскладки. Tabs.ENUMS.Orientation.',
  },
  {
    name: 'activateOnFocus',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Активировать вкладку при фокусе (клавиатура).',
  },
  {
    name: 'loopFocus',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Зациклить фокус по вкладкам.',
  },
  {
    name: 'value',
    typeSummary: 'any',
    type: 'any | null | undefined',
    description: 'Контролируемое значение активной вкладки.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'any',
    type: 'any | null | undefined',
    description: 'Начальное значение в uncontrolled-режиме.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(value: any) => void',
    description: 'Колбек смены активной вкладки.',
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
    description: 'Обычно Tabs.Header и Tabs.Content.',
  },
];

export const PageTabsApiHeaderConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег списка вкладок.',
  },
  {
    name: 'activateOnFocus',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Переопределяет activateOnFocus корня для этого Header.',
  },
  {
    name: 'loopFocus',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Переопределяет loopFocus корня для этого Header.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на список.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Tabs.Header.Indicator и Tabs.Header.Item.',
  },
];

export const PageTabsApiHeaderItemConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'any',
    type: 'any',
    description: 'Значение вкладки. Должно совпадать с Tabs.Content.Item.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает вкладку.',
  },
  {
    name: '…',
    typeSummary: 'Button.Props',
    type: 'Button.Props',
    description:
      'Пропсы Button. По умолчанию variant=ghost, press=none, size из Tabs.',
  },
];

export const PageTabsApiHeaderIndicatorConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'span')",
    defaultValue: "'span'",
    description: 'Тег индикатора активной вкладки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на индикатор.',
  },
];

export const PageTabsApiContentConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'enum',
    type: "'primary' | 'secondary' | 'tertiary'",
    defaultValue: "'primary'",
    description: 'Фон панели. Tabs.Content.ENUMS.Variant.',
  },
  {
    name: 'isShadow',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Маска по краям панели (fade) по orientation. Горизонталь - слева/справа, вертикаль - сверху/снизу.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на контейнер панелей (Swiper).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Tabs.Content.Item. Порядок Item задаёт слайды.',
  },
  {
    name: '…',
    typeSummary: 'Swiper.Props',
    type: 'Swiper.Props (без children / onSwiper / slidesPerView / initialSlide / direction)',
    description: 'Пропсы Swiper. Направление берётся из orientation Tabs.',
  },
];

export const PageTabsApiContentItemConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'any',
    type: 'any',
    description: 'Значение панели. Должно совпадать с Tabs.Header.Item.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент панели.',
  },
];
