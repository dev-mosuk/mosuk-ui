import type { ApiItem } from '@/shared/app/components/Api';

export const PageDrawerApiRootConstants: ApiItem[] = [
  {
    name: 'direction',
    typeSummary: 'union',
    type: "'top' | 'bottom' | 'left' | 'right' | 'center'",
    defaultValue: "'bottom'",
    description: 'Край, с которого выезжает панель. Задаёт swipe-направление.',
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
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description:
      'Контролируемое открытие. Base UI open не публичный prop (open?: never).',
  },
  {
    name: 'onOpenChange',
    typeSummary: 'function',
    type: '(open: boolean) => void',
    description: 'Колбек при смене открытия. Вместе с isOpen задает controlled-режим.',
  },
  {
    name: 'onOpenChangeComplete',
    typeSummary: 'function',
    type: '(open: boolean) => void',
    description: 'Колбек после завершения анимации открытия или закрытия.',
  },
  {
    name: 'defaultOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Начальное открытие в uncontrolled-режиме.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Open и Viewport.',
  },
];

export const PageDrawerApiOpenConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое триггера.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на триггер.',
  },
];

export const PageDrawerApiCloseConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое кнопки закрытия.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Close.',
  },
];

export const PageDrawerApiViewportConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Backdrop и Popup.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Viewport.',
  },
];

export const PageDrawerApiBackdropConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Backdrop.',
  },
];

export const PageDrawerApiPopupConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary'",
    defaultValue: "'primary'",
    description: 'Поверхность панели: фон, бордер и тень.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Handle, Header, Body, Footer и Close.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Popup.',
  },
];

export const PageDrawerApiHandleConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент ручки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Handle.',
  },
];

export const PageDrawerApiHeaderConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент шапки.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Заголовок и действия.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Header.',
  },
];

export const PageDrawerApiBodyConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент тела.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Основной скроллируемый контент.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Body.',
  },
];

export const PageDrawerApiFooterConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент подвала.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Действия и Close.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Footer.',
  },
];
