import type { ApiItem } from '@/shared/app/components/Api';

export const PageTooltipApiRootConstants: ApiItem[] = [
  {
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Контролируемое открытие.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает подсказку.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Open и Content.',
  },
];

export const PageTooltipApiOpenConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'button')",
    defaultValue: "'button'",
    description: 'Тег или компонент триггера, например Button.',
  },
  {
    name: 'delay',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '0',
    description: 'Задержка открытия на hover, мс.',
  },
  {
    name: 'closeDelay',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Задержка закрытия, мс.',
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

export const PageTooltipApiContentConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary'",
    defaultValue: "'primary'",
    description: 'Поверхность подсказки: фон, бордер и тень.',
  },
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
    description: 'Тег или компонент панели.',
  },
  {
    name: 'container',
    typeSummary: 'union',
    type: 'Portal container | undefined',
    description: 'Контейнер для Portal.',
  },
  {
    name: 'keepMounted',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Оставлять Portal смонтированным после закрытия.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Content.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст подсказки и опционально Content.Arrow.',
  },
];

export const PageTooltipApiArrowConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент стрелки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Arrow.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Кастомное содержимое стрелки.',
  },
];
