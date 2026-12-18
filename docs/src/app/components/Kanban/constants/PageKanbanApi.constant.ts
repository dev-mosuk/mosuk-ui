import type { ApiItem } from '@/shared/app/components/Api';

export const PageKanbanApiUseKanbanPropsConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'array',
    type: 'T[]',
    description: 'Контролируемый список карточек на доске.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'array',
    type: 'T[]',
    defaultValue: '[]',
    description: 'Начальное значение в неконтролируемом режиме.',
  },
  {
    name: 'getItemValue',
    typeSummary: 'function',
    type: '(item: T) => string',
    description:
      'Уникальный id карточки для dnd-kit. Совпадает с Kanban.Card value.',
  },
  {
    name: 'getColumnId',
    typeSummary: 'function',
    type: '(item: T) => string',
    description: 'Id колонки, в которой лежит карточка.',
  },
  {
    name: 'setColumnId',
    typeSummary: 'function',
    type: '(item: T, columnId: string) => T',
    description:
      'Обновляет карточку при переносе в другую колонку (иммутабельная копия с новым columnId).',
  },
  {
    name: 'onValueChange',
    typeSummary: 'function',
    type: '(value: T[]) => void',
    description: 'Вызывается при изменении массива карточек.',
  },
];

export const PageKanbanApiUseKanbanReturnConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'array',
    type: 'T[]',
    description: 'Текущий массив карточек.',
  },
  {
    name: 'setValue',
    typeSummary: 'function',
    type: '(value: T[] | ((previous: T[]) => T[])) => void',
    description: 'Обновляет массив карточек.',
  },
  {
    name: 'getItemValue',
    typeSummary: 'function',
    type: '(item: T) => string',
    description: 'Тот же колбэк, что передан в useKanban.',
  },
  {
    name: 'getColumnId',
    typeSummary: 'function',
    type: '(item: T) => string',
    description: 'Тот же колбэк, что передан в useKanban.',
  },
  {
    name: 'setColumnId',
    typeSummary: 'function',
    type: '(item: T, columnId: string) => T',
    description: 'Тот же колбэк, что передан в useKanban.',
  },
  {
    name: 'getItemsByColumnId',
    typeSummary: 'function',
    type: '(columnId: string) => T[]',
    description: 'Карточки одной колонки в текущем порядке.',
  },
  {
    name: 'moveItem',
    typeSummary: 'function',
    type: '(itemId: string, toColumnId: string, toIndex?: number) => void',
    description: 'Перенос карточки в другую колонку программно.',
  },
  {
    name: 'reorderItem',
    typeSummary: 'function',
    type: '(itemId: string, overItemId: string) => void',
    description: 'Перестановка карточек внутри одной колонки программно.',
  },
];

export const PageKanbanApiUseKanbanColumnConstants: ApiItem[] = [
  {
    name: 'kanban',
    typeSummary: 'object',
    type: 'UseKanbanReturn<T>',
    description: 'Результат useKanban.',
  },
  {
    name: 'columnId',
    typeSummary: 'string',
    type: 'string',
    description: 'Id колонки, для которой нужны items.',
  },
];

export const PageKanbanApiUseKanbanColumnReturnConstants: ApiItem[] =
  [
    {
      name: 'items',
      typeSummary: 'array',
      type: 'T[]',
      description: 'Карточки выбранной колонки.',
    },
    {
      name: 'columnId',
      typeSummary: 'string',
      type: 'string',
      description: 'Id колонки из аргумента хука.',
    },
  ];

export const PageKanbanApiRootConstants: ApiItem[] = [
  {
    name: 'kanban',
    typeSummary: 'object',
    type: 'UseKanbanReturn<T>',
    description:
      'Обязательный результат useKanban: value, setValue, getItemValue, getColumnId и helpers.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    description:
      'Масштаб токенов доски через CSS-переменную --kanban-size-prop.',
  },
  {
    name: 'hasPlaceholder',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'true',
    description:
      'Оставляет полупрозрачный placeholder карточки на месте drag. Влияет на анимацию Overlay.',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description: 'Инлайн-стили корневого контейнера доски.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы корня (mosuk-kanban).',
  },
  {
    name: 'sensors',
    typeSummary: 'array',
    type: 'SensorDescriptor<any>[]',
    description: 'Сенсоры DndContext. По умолчанию mouse, touch и keyboard.',
  },
  {
    name: 'measuring',
    typeSummary: 'object',
    type: 'MeasuringConfiguration',
    description: 'Конфиг измерения droppable. По умолчанию droppable: Always.',
  },
  {
    name: 'modifiers',
    typeSummary: 'array',
    type: 'Modifier[]',
    description:
      'Модификаторы координат. Прокидываются в DndContext и Overlay.',
  },
  {
    name: 'collisionDetection',
    typeSummary: 'function',
    type: 'CollisionDetection',
    defaultValue: 'closestCorners',
    description: 'Алгоритм коллизий DndContext.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Kanban.Column, Kanban.Overlay. Перетаскивание обрабатывается внутри Kanban.',
  },
  {
    name: '…',
    typeSummary: 'object',
    type: 'DndContextProps',
    description:
      'Остальные пропы @dnd-kit/core DndContext, кроме onDragStart, onDragOver, onDragEnd, onDragCancel.',
  },
];

export const PageKanbanApiColumnConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы колонки (mosuk-kanban-column).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Kanban.Column.Header и Kanban.Column.Body.',
  },
];

export const PageKanbanApiColumnHeaderConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы шапки колонки.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Заголовок, Kanban.Column.Header.Count и Kanban.Column.Header.Actions.',
  },
];

export const PageKanbanApiColumnBodyConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы тела колонки с прокруткой.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Kanban.CardList или Kanban.Empty.',
  },
];

export const PageKanbanApiCardListConstants: ApiItem[] = [
  {
    name: 'columnId',
    typeSummary: 'string',
    type: 'string',
    description:
      'Id droppable-контейнера и колонки. Совпадает с id в getColumnId.',
  },
  {
    name: 'items',
    typeSummary: 'array',
    type: 'string[]',
    description:
      'Упорядоченные id карточек для SortableContext внутри колонки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы списка карточек.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Kanban.Card, Kanban.DropIndicator, Kanban.Empty и другие узлы колонки.',
  },
];

export const PageKanbanApiCardConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'string',
    type: 'string',
    description: 'Id sortable-элемента. Совпадает с getItemValue(item).',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает drag для карточки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы карточки (mosuk-kanban-card).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое карточки и опционально Kanban.Card.Handle.',
  },
];

export const PageKanbanApiCardHandleConstants: ApiItem[] = [
  {
    name: 'isCursor',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Показывает cursor-grab на ручке, когда drag не активен.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы ручки (mosuk-kanban-card-handle).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Иконка захвата. Слушатели dnd вешаются на ручку, а не на всю карточку.',
  },
];

export const PageKanbanApiDropIndicatorConstants: ApiItem[] = [
  {
    name: 'isActive',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Показывает линию вставки (data-active). Обычно вычисляется из over id dnd-kit.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы индикатора (mosuk-kanban-drop-indicator).',
  },
];

export const PageKanbanApiEmptyConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы пустого состояния колонки.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст или иллюстрация, когда в колонке нет карточек.',
  },
];

export const PageKanbanApiOverlayConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'union',
    type: 'ReactNode | ((params: { value: UniqueIdentifier }) => ReactNode)',
    description: 'Контент DragOverlay. Функция получает id активной карточки.',
  },
  {
    name: 'dropAnimation',
    typeSummary: 'object',
    type: 'DropAnimation | null',
    description:
      'Анимация при отпускании. По умолчанию зависит от hasPlaceholder у Kanban.',
  },
  {
    name: 'modifiers',
    typeSummary: 'array',
    type: 'Modifier[]',
    description: 'Модификаторы Overlay. Если не заданы, берутся из Kanban.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы DragOverlay (mosuk-kanban-overlay).',
  },
  {
    name: '…',
    typeSummary: 'object',
    type: 'DragOverlayProps',
    description: 'Остальные пропы @dnd-kit/core DragOverlay, кроме children.',
  },
];
