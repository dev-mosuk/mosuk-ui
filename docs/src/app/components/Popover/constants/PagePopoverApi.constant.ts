import type { ApiItem } from '@/shared/app/components/Api';

export const PagePopoverApiRootConstants: ApiItem[] = [
  {
    name: 'keepMounted',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Оставлять Portal смонтированным после закрытия.',
  },
  {
    name: 'container',
    typeSummary: 'union',
    type: 'Portal container | undefined',
    description: 'Контейнер для Portal.',
  },
  {
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description:
      'Контролируемое открытие popover. Base UI open не публичный prop (open?: never).',
  },
  {
    name: 'onOpenChange',
    typeSummary: 'function',
    type: '(isOpen: boolean) => void',
    description: 'Колбэк при смене открытого состояния.',
  },
  {
    name: 'onOpenChangeComplete',
    typeSummary: 'function',
    type: '(isOpen: boolean) => void',
    description: 'Колбэк после завершения анимации открытия или закрытия.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Open, Overview и при необходимости Close.',
  },
];

export const PagePopoverApiOpenConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'button')",
    defaultValue: "'button'",
    description: 'Тег или компонент триггера, например Button.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает триггер.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref | undefined',
    description: 'Ref на DOM-элемент или компонент as.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на триггер.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое триггера.',
  },
];

export const PagePopoverApiCloseConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'button')",
    defaultValue: "'button'",
    description: 'Тег или компонент кнопки закрытия.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает кнопку закрытия.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref | undefined',
    description: 'Ref на DOM-элемент или компонент as.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Close.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое кнопки закрытия.',
  },
];

export const PagePopoverApiOverviewConstants: ApiItem[] = [
  {
    name: 'side',
    typeSummary: 'union',
    type: "'top' | 'bottom' | 'left' | 'right'",
    description: 'Сторона относительно триггера.',
  },
  {
    name: 'align',
    typeSummary: 'union',
    type: "'start' | 'center' | 'end'",
    defaultValue: "'center'",
    description: 'Выравнивание вдоль стороны.',
  },
  {
    name: 'sideOffset',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '8',
    description: 'Отступ от триггера в пикселях.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент Positioner.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Overview.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Overview.Popup.',
  },
];

export const PagePopoverApiPopupConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary'",
    defaultValue: "'primary'",
    description: 'Поверхность панели: фон, бордер и тень.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент панели.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Popup.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент панели и опционально Close.',
  },
];
