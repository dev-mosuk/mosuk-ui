import type { ApiItem } from '@/shared/app/components/Api';

export const PageSortableApiRootConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'array',
    type: 'T[]',
    description: 'Текущий порядок элементов. Контролируемое значение списка.',
  },
  {
    name: 'getItemValue',
    typeSummary: 'function',
    type: '(item: T) => string',
    description:
      'Возвращает уникальный id элемента для dnd-kit. Должен совпадать с Sortable.Item value.',
  },
  {
    name: 'onValueChange',
    typeSummary: 'function',
    type: '(value: T[]) => void',
    description:
      'Вызывается при успешном переносе, если не задан onMove. Передаёт новый массив.',
  },
  {
    name: 'strategy',
    typeSummary: 'union',
    type: "SortableStrategy | 'vertical' | 'horizontal' | 'grid' | SortingStrategy",
    defaultValue: "'vertical'",
    description:
      'Стратегия сортировки dnd-kit. Короткие строки - Sortable.ENUMS.Strategy, либо кастомная SortingStrategy.',
  },
  {
    name: 'hasPlaceholder',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Оставляет полупрозрачный placeholder на месте перетаскиваемого элемента.',
  },
  {
    name: 'onValueCommit',
    typeSummary: 'function',
    type: '(value: T[], meta: SortableCommitMeta<T>) => void',
    description:
      'Вызывается вместе с onValueChange после drop: meta с индексами и previousValue.',
  },
  {
    name: 'onMove',
    typeSummary: 'function',
    type: '(event: SortableMoveEvent) => void',
    description:
      'Кастомный обработчик drop. Если задан, onValueChange из Sortable не вызывается - порядок меняете сами.',
  },
  {
    name: 'onDragStart',
    typeSummary: 'function',
    type: '(event: DragStartEvent) => void',
    description: 'Колбэк DndContext при начале перетаскивания.',
  },
  {
    name: 'onDragEnd',
    typeSummary: 'function',
    type: '(event: DragEndEvent) => void',
    description:
      'Колбэк DndContext после завершения жеста (включая отмену перемещения).',
  },
  {
    name: 'onDragCancel',
    typeSummary: 'function',
    type: '(event: DragCancelEvent) => void',
    description: 'Колбэк DndContext при отмене drag.',
  },
  {
    name: 'sensors',
    typeSummary: 'object',
    type: 'SensorDescriptor<any>[]',
    description:
      'Сенсоры DndContext. По умолчанию mouse, touch и keyboard с активацией по distance/delay.',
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
      'Модификаторы координат drag. Прокидываются в DndContext и Overlay.',
  },
  {
    name: 'collisionDetection',
    typeSummary: 'function',
    type: 'CollisionDetection',
    description: 'Алгоритм коллизий DndContext.',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description: 'Инлайн-стили корневого контейнера списка.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы корневого контейнера (mosuk-sortable).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Sortable.Item, опционально Sortable.Overlay. Без Overlay клонируется активный Item в портал.',
  },
];

export const PageSortableApiItemConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'string',
    type: 'string',
    description:
      'Id элемента в SortableContext. Совпадает с getItemValue для соответствующего item.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает сортировку для строки (data-disabled).',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<HTMLDivElement>',
    description: 'Реф на DOM-элемент строки.',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description:
      'Инлайн-стили. Мержатся с transform/transition из useSortable.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы строки (mosuk-sortable-item).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое строки и опционально Sortable.Item.Handle.',
  },
];

export const PageSortableApiItemHandleConstants: ApiItem[] = [
  {
    name: 'isCursor',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'true',
    description:
      'Показывает cursor-grab на ручке, когда drag не активен (data-cursor).',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<HTMLDivElement>',
    description: 'Реф на DOM-элемент ручки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы ручки (mosuk-sortable-item-handle).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Иконка или подпись зоны захвата. Слушатели dnd вешаются сюда.',
  },
];

export const PageSortableApiOverlayConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'union',
    type: 'ReactNode | ((params: { value: UniqueIdentifier }) => ReactNode)',
    description: 'Контент DragOverlay. Функция получает id активного элемента.',
  },
  {
    name: 'dropAnimation',
    typeSummary: 'object',
    type: 'DropAnimation | null',
    description:
      'Анимация при отпускании. По умолчанию зависит от hasPlaceholder у Sortable.',
  },
  {
    name: 'modifiers',
    typeSummary: 'array',
    type: 'Modifier[]',
    description: 'Модификаторы Overlay. Если не заданы, берутся из Sortable.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы DragOverlay (mosuk-sortable-overlay).',
  },
  {
    name: '…',
    typeSummary: 'object',
    type: 'DragOverlayProps',
    description: 'Остальные пропы @dnd-kit/core DragOverlay, кроме children.',
  },
];
