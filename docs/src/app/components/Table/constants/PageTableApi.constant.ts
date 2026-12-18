import type { ApiItem } from '@/shared/app/components/Api';

export const PageTableApiRootConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary'",
    defaultValue: "'primary'",
    description:
      'Визуальный вариант. primary - контейнер с фоном, secondary - плоский.',
  },
  {
    name: 'data-virtualized',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description:
      'Включает стили kit для RAC Virtualizer. Пара Virtualizer + TableLayout снаружи.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы корневого shell.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Table.Scroll.',
  },
];

export const PageTableApiScrollConstants: ApiItem[] = [
  {
    name: 'isResizable',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Включает ResizableTableContainer и ресайз колонок через Column.Resizer.',
  },
  {
    name: 'onResizeStart',
    typeSummary: 'function',
    type: 'ResizableTableContainerProps["onResizeStart"]',
    description: 'Колбек начала ресайза колонки.',
  },
  {
    name: 'onResize',
    typeSummary: 'function',
    type: 'ResizableTableContainerProps["onResize"]',
    description: 'Колбек во время ресайза.',
  },
  {
    name: 'onResizeEnd',
    typeSummary: 'function',
    type: 'ResizableTableContainerProps["onResizeEnd"]',
    description: 'Колбек окончания ресайза.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы горизонтального scroll-контейнера.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Table.Content.',
  },
];

export const PageTableApiContentConstants: ApiItem[] = [
  {
    name: 'aria-label',
    typeSummary: 'string',
    type: 'string',
    description: 'Доступное имя таблицы.',
  },
  {
    name: 'keyboardNavigationBehavior',
    typeSummary: 'union',
    type: "'tab' | ...",
    defaultValue: "'tab'",
    description: 'Поведение клавиатурной навигации RAC Table.',
  },
  {
    name: 'sortDescriptor',
    typeSummary: 'object',
    type: 'SortDescriptor',
    description: 'Controlled сортировка (column + direction).',
  },
  {
    name: 'onSortChange',
    typeSummary: 'function',
    type: '(descriptor: SortDescriptor) => void',
    description: 'Колбек смены сортировки.',
  },
  {
    name: 'selectionMode',
    typeSummary: 'union',
    type: "'none' | 'single' | 'multiple'",
    defaultValue: "'none'",
    description: 'Режим выбора строк (RAC).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Header, Body, опционально Table.Content.Foot.',
  },
];

export const PageTableApiHeaderConstants: ApiItem[] = [
  {
    name: 'isSticky',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Липкая шапка при вертикальном скролле внутри scroll.',
  },
  {
    name: 'columns',
    typeSummary: 'array',
    type: 'T[]',
    description: 'Динамические колонки для render prop.',
  },
  {
    name: 'children',
    typeSummary: 'union',
    type: 'ReactNode | ((column: T) => ReactNode)',
    description: 'Статические колонки или render prop.',
  },
];

export const PageTableApiColumnConstants: ApiItem[] = [
  {
    name: 'id',
    typeSummary: 'string',
    type: 'string | number',
    description: 'Идентификатор колонки.',
  },
  {
    name: 'sticky',
    typeSummary: 'union',
    type: "'start' | 'end'",
    description:
      'Липкий край колонки при горизонтальном скролле (Table.ENUMS.StickyEdge).',
  },
  {
    name: 'isSortable',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Разрешает сортировку (maps to allowsSorting).',
  },
  {
    name: 'isArrowNavigation',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Стрелочная навигация по колонке.',
  },
  {
    name: 'isRowHeader',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Колонка как row header.',
  },
  {
    name: 'defaultWidth',
    typeSummary: 'union',
    type: 'string | number',
    description: 'Ширина по умолчанию при isResizable.',
  },
  {
    name: 'minWidth',
    typeSummary: 'number',
    type: 'number',
    description: 'Минимальная ширина при ресайзе.',
  },
  {
    name: 'children',
    typeSummary: 'union',
    type: 'ReactNode | ((values) => ReactNode)',
    description: 'Контент или render prop с sortDirection.',
  },
];

export const PageTableApiSortableConstants: ApiItem[] = [
  {
    name: 'sortDirection',
    typeSummary: 'union',
    type: "'ascending' | 'descending'",
    description: 'Текущее направление сортировки из Column render prop.',
  },
  {
    name: 'showIndicator',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Показывать индикатор направления.',
  },
  {
    name: 'indicator',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Кастомный индикатор вместо chevron.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подпись колонки.',
  },
];

export const PageTableApiResizerConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы ручки ресайза.',
  },
];

export const PageTableApiBodyConstants: ApiItem[] = [
  {
    name: 'items',
    typeSummary: 'array',
    type: 'T[]',
    description: 'Динамические строки для render prop.',
  },
  {
    name: 'renderEmptyState',
    typeSummary: 'function',
    type: '() => ReactNode',
    description: 'Контент при пустом наборе строк.',
  },
  {
    name: 'children',
    typeSummary: 'union',
    type: 'ReactNode | ((item: T) => ReactNode)',
    description: 'Статические строки или render prop.',
  },
];

export const PageTableApiRowConstants: ApiItem[] = [
  {
    name: 'id',
    typeSummary: 'union',
    type: 'string | number',
    description: 'Идентификатор строки.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Ячейки и Collection.',
  },
];

export const PageTableApiCellConstants: ApiItem[] = [
  {
    name: 'sticky',
    typeSummary: 'union',
    type: "'start' | 'end'",
    description:
      'Липкий край ячейки при горизонтальном скролле (Table.ENUMS.StickyEdge).',
  },
  {
    name: 'isArrowNavigation',
    typeSummary: 'boolean',
    type: 'boolean',
    description: 'Стрелочная навигация по ячейке.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое ячейки.',
  },
];

export const PageTableApiCollectionConstants: ApiItem[] = [
  {
    name: 'items',
    typeSummary: 'array',
    type: 'T[]',
    description: 'Элементы коллекции для динамических ячеек.',
  },
  {
    name: 'children',
    typeSummary: 'function',
    type: '(item: T) => ReactNode',
    description: 'Render prop для каждого элемента.',
  },
];

export const PageTableApiLoadMoreConstants: ApiItem[] = [
  {
    name: 'isLoading',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Идёт ли подгрузка.',
  },
  {
    name: 'onLoadMore',
    typeSummary: 'function',
    type: '() => void',
    description: 'Вызывается, когда sentinel в зоне видимости.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно LoadMore.Content с индикатором.',
  },
];

export const PageTableApiLoadMoreContentConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы контейнера индикатора.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Индикатор загрузки.',
  },
];

export const PageTableApiVirtualizerConstants: ApiItem[] = [
  {
    name: 'layout',
    typeSummary: 'class',
    type: 'TableLayout | ListLayout | …',
    description: 'Класс layout из @mosuk/ui/components/virtualizer.',
  },
  {
    name: 'layoutOptions',
    typeSummary: 'object',
    type: 'TableLayoutProps | …',
    description:
      'rowHeight, headingHeight и др. Стартовые значения для Table - VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS.',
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
    description: 'Обычно Table с data-virtualized.',
  },
];

export const PageTableApiTableLayoutConstants: ApiItem[] = [
  {
    name: 'rowHeight',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '48',
    description: 'Фиксированная высота строки в px.',
  },
  {
    name: 'headingHeight',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '48',
    description: 'Фиксированная высота заголовка в px.',
  },
  {
    name: 'estimatedRowHeight',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Оценка высоты при переменных строках.',
  },
  {
    name: 'loaderHeight',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '48',
    description: 'Высота loader для load more внутри виртуализированной таблицы.',
  },
];

export const PageTableApiFooterConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Контент под таблицей (summary, пагинация). Сосед Table.Scroll, не внутри Table.Content.',
  },
];

export const PageTableApiContentFootConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Строка <tfoot> внутри Table.Content (RAC).',
  },
];

export const PageTableApiContentFootColumnConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Ячейка строки tfoot.',
  },
];