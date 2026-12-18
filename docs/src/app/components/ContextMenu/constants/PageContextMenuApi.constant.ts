import type { ApiItem } from '@/shared/app/components/Api';

export const PageContextMenuApiRootConstants: ApiItem[] = [
  {
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Контролируемое открытие меню.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Отключает контекстное меню.',
  },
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
    description: 'Open и Overview.',
  },
];

export const PageContextMenuApiOpenConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент зоны ПКМ / long-press.',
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
    description: 'Дополнительные классы на Open.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое зоны, по которой открывают меню.',
  },
];

export const PageContextMenuApiOverviewConstants: ApiItem[] = [
  {
    name: 'side',
    typeSummary: 'union',
    type: "'top' | 'bottom' | 'left' | 'right' | …",
    description: 'Предпочтительная сторона относительно курсора.',
  },
  {
    name: 'align',
    typeSummary: 'union',
    type: "'start' | 'center' | 'end'",
    description: 'Выравнивание панели.',
  },
  {
    name: 'sideOffset',
    typeSummary: 'number',
    type: 'number | OffsetFunction | undefined',
    defaultValue: '0',
    description: 'Отступ от точки курсора.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на Positioner.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Overview.Popup.',
  },
];

export const PageContextMenuApiPopupConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "ContextMenu.ENUMS.Variant | `${Variant}`",
    defaultValue: "'primary'",
    description: 'Вариант оформления панели.',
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
    description: 'Пункты меню и Separator.',
  },
];

export const PageContextMenuApiSeparatorConstants: ApiItem[] = [
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Ориентация разделителя.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы.',
  },
];
