import type { ApiItem } from '@/shared/app/components/Api';

export const PageVirtualizerApiRootConstants: ApiItem[] = [
  {
    name: 'layout',
    typeSummary: 'class',
    type: 'ListLayout | GridLayout | TableLayout',
    description: 'Класс layout из того же модуля virtualizer.',
  },
  {
    name: 'layoutOptions',
    typeSummary: 'object',
    type: 'object',
    description:
      'Опции layout. Для Table - VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS.',
  },
  {
    name: 'shouldObserveItemSize',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'ResizeObserver для переменной высоты строк.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Коллекция React Aria: ListBox, Table и др.',
  },
];

export const PageVirtualizerApiTableDefaultsConstants: ApiItem[] = [
  {
    name: 'headingHeight',
    typeSummary: 'number',
    type: '40',
    defaultValue: '40',
    description: 'Стартовая высота заголовка Table при --spacing: 4px.',
  },
  {
    name: 'rowHeight',
    typeSummary: 'number',
    type: '44',
    defaultValue: '44',
    description: 'Стартовая высота строки Table при --spacing: 4px.',
  },
];
