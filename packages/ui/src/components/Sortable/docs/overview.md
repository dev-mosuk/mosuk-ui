# Sortable

Импорт:

```tsx
import { Sortable, arrayMove, useSortable } from '@mosuk/ui/components/Sortable';
```

Устаревший путь (deprecated): `@mosuk/ui/components/sortable`.

Re-export: `arrayMove`, `useSortable` из `@dnd-kit/sortable`.

## Когда использовать

- Перестановка элементов списка drag-and-drop с контролируемым `value: T[]`.
- Ручка перетаскивания — `Sortable.Item.Handle`; превью — `Sortable.Overlay`.
- Не для кросс-колоночного борда — `Kanban`.

## Anatomy

```tsx
<Sortable value={items} getItemValue={…} onValueChange={…}>
  <Sortable.Item value="id">…</Sortable.Item>
  <Sortable.Item value="id2">
    <Sortable.Item.Handle />
    …
  </Sortable.Item>
  <Sortable.Overlay>…</Sortable.Overlay>
</Sortable>
```

`Sortable.ENUMS.Strategy`.

## Usage

```tsx
import classNames from 'classnames';
import { useCallback, useState } from 'react';
import { Sortable } from '@mosuk/ui/components/Sortable';

type Row = { id: string; label: string };

export default function OrderedList() {
  const [items, setItems] = useState<Row[]>([
    { id: '1', label: 'Первый' },
    { id: '2', label: 'Второй' },
  ]);
  const getItemValue = useCallback((item: Row) => item.id, []);

  return (
    <Sortable
      value={items}
      getItemValue={getItemValue}
      onValueChange={setItems}
      className={classNames('flex flex-col', 'gap-2')}
    >
      {items.map((item, index) => (
        <Sortable.Item key={index} value={item.id} className={classNames('rounded-lg', 'border', 'px-3 py-2')}>
          {item.label}
        </Sortable.Item>
      ))}
      <Sortable.Overlay>
        {({ value }) => <div className={classNames('opacity-80')}>#{value}</div>}
      </Sortable.Overlay>
    </Sortable>
  );
}
```

## Examples

### С handle

```tsx
import { GripVertical } from 'lucide-react';
import classNames from 'classnames';
import { Sortable } from '@mosuk/ui/components/Sortable';

export function RowWithHandle({ item }: { item: { id: string; label: string } }) {
  return (
    <Sortable.Item value={item.id} className={classNames('flex items-center', 'gap-2')}>
      <Sortable.Item.Handle isCursor className={classNames('p-1')}>
        <GripVertical size={16} />
      </Sortable.Item.Handle>
      {item.label}
    </Sortable.Item>
  );
}
```

### Strategy vertical

```tsx
import { Sortable } from '@mosuk/ui/components/Sortable';

export default function VerticalSortable(props: React.ComponentProps<typeof Sortable>) {
  return (
    <Sortable strategy={Sortable.ENUMS.Strategy.Vertical} {...props} />
  );
}
```

### onValueCommit

```tsx
import { Sortable } from '@mosuk/ui/components/Sortable';

export function logCommit(
  _items: unknown[],
  meta: { activeIndex: number; overIndex: number },
) {
  console.log(meta.activeIndex, meta.overIndex);
}
```

### Disabled item

```tsx
import { Sortable } from '@mosuk/ui/components/Sortable';

export function LockedItem({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <Sortable.Item value={id} isDisabled>
      {children}
    </Sortable.Item>
  );
}
```

## Styling

Собственных `--*` в kit нет. Стили карточек — `className` на `Sortable.Item`. Контейнер списка — `className` на `Sortable`.

| Часть | `className` |
| --- | --- |
| `Sortable` | flex/grid, gap, width |
| `Sortable.Item` | border, background, padding |
| `Sortable.Item.Handle` | hit area ручки; `isCursor` — курсор grab |
| `Sortable.Overlay` | стили ghost (часто полупрозрачная копия) |

`hasPlaceholder` — слот placeholder в DOM (layout), не CSS variable.

Props `strategy`, `hasPlaceholder` — поведение DnD, не внешние переменные.

## API

### `Sortable<T>`

| Prop | Тип | Описание |
| --- | --- | --- |
| `value` | `T[]` | Контролируемый порядок |
| `getItemValue` | `(item: T) => string` | Стабильный id |
| `strategy` | `SortableStrategy` \| `SortingStrategy` | Ось сортировки |
| `hasPlaceholder` | `boolean` | Placeholder при drag |
| `style` | `CSSProperties` | |
| `className` | `string` | |
| `onValueChange` | `(value: T[]) => void` | Обязателен |
| `onValueCommit` | `(value, meta) => void` | После drop |
| `onMove` | `SortableMoveEvent` | |
| `onDragStart` | `DragStartEvent` | |
| `onDragEnd` | `DragEndEvent` | |
| `onDragCancel` | `DragCancelEvent` | |
| `children` | `ReactNode` | Items + Overlay |
| … | `DndContextProps` кроме children и колбеков | sensors, collisionDetection, … |

### `Sortable.Item`

| Prop | Тип | Описание |
| --- | --- | --- |
| `value` | `string` | Id (как `getItemValue`) |
| `isDisabled` | `boolean` | |
| `ref` | `Ref<HTMLDivElement>` | |
| … | `HTMLAttributes<HTMLDivElement>` | |

### `Sortable.Item.Handle`

| Prop | Тип | Описание |
| --- | --- | --- |
| `isCursor` | `boolean` | cursor-grab |
| `ref` | `Ref<HTMLDivElement>` | |
| … | `HTMLAttributes<HTMLDivElement>` | |

### `Sortable.Overlay`

| Prop | Тип | Описание |
| --- | --- | --- |
| `children` | `ReactNode` \| `({ value }) => ReactNode` | |
| … | `DragOverlayProps` без children | |

## Accessibility

- Обеспечьте keyboard reorder через dnd-kit sensors (по умолчанию из `DndContextProps`) или не полагайтесь только на мышь.
- Ручка: иконка + `aria-label` на handle или видимый текст строки.
- `isDisabled` — исключает item из drag.

## Anti-patterns

### Bad

```tsx
<div onDragStart={…}>
  <Sortable value={items} getItemValue={…} onValueChange={…}>
```

### Good

```tsx
<Sortable value={items} getItemValue={…} onValueChange={…}>
```

### Bad

```tsx
<Sortable.Item value={id}>
  <div draggable>Весь ряд</div>
</Sortable.Item>
```

### Good

```tsx
<Sortable.Item value={id}>
  <Sortable.Item.Handle aria-label='Переместить' />
  Текст
</Sortable.Item>
```