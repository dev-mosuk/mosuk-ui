# Kanban

Импорт:

```tsx
import { Kanban, useKanban, useKanbanColumn } from '@mosuk/ui/components/Kanban';
```

Устаревший путь (deprecated): `@mosuk/ui/components/kanban`.

## Когда использовать

- Доска с колонками и карточками, drag между колонками и reorder внутри.
- Состояние — `useKanban`; UI — compound `Kanban.*`.
- Пустая колонка — `Kanban.Empty` внутри `Column.Body`.

## Anatomy

```tsx
const kanban = useKanban({ … });

<Kanban kanban={kanban} hasPlaceholder>
  <Kanban.Column>
    <Kanban.Column.Header>
      Заголовок
      <Kanban.Column.Header.Count />
      <Kanban.Column.Header.Actions />
    </Kanban.Column.Header>
    <Kanban.Column.Body>
      <Kanban.CardList columnId="todo" items={ids}>
        <Kanban.Card value="id">
          <Kanban.Card.Handle />
        </Kanban.Card>
      </Kanban.CardList>
      <Kanban.Empty />
      <Kanban.DropIndicator />
    </Kanban.Column.Body>
  </Kanban.Column>
  <Kanban.Overlay />
</Kanban>
```

Части: `Column` (Header/Count/Actions, Body), `CardList`, `Card` (Handle), `DropIndicator`, `Empty`, `Overlay`.

## Usage

```tsx
import classNames from 'classnames';
import { Kanban, useKanban } from '@mosuk/ui/components/Kanban';

type Task = { id: string; title: string; columnId: string };

export default function Board() {
  const kanban = useKanban<Task>({
    defaultValue: [],
    getItemValue: (t) => t.id,
    getColumnId: (t) => t.columnId,
    setColumnId: (t, columnId) => ({ ...t, columnId }),
  });

  return (
    <Kanban kanban={kanban} className={classNames('flex gap-4')}>
      <Kanban.Column>
        <Kanban.Column.Header>To do</Kanban.Column.Header>
        <Kanban.Column.Body>
          <Kanban.CardList
            columnId='todo'
            items={kanban.getItemsByColumnId('todo').map(kanban.getItemValue)}
          >
            {kanban.getItemsByColumnId('todo').map((task, index) => (
              <Kanban.Card key={index} value={task.id}>
                {task.title}
              </Kanban.Card>
            ))}
          </Kanban.CardList>
        </Kanban.Column.Body>
      </Kanban.Column>
      <Kanban.Overlay />
    </Kanban>
  );
}
```

## Examples

### Count и actions

```tsx
import { Kanban } from '@mosuk/ui/components/Kanban';

export function ColumnHeader({ label, count }: { label: string; count: number }) {
  return (
    <Kanban.Column.Header>
      <span>{label}</span>
      <Kanban.Column.Header.Count>{count}</Kanban.Column.Header.Count>
      <Kanban.Column.Header.Actions>{/* меню */}</Kanban.Column.Header.Actions>
    </Kanban.Column.Header>
  );
}
```

### Handle на карточке

```tsx
import { GripVertical } from 'lucide-react';
import { Kanban } from '@mosuk/ui/components/Kanban';

export function DraggableCard({ id, title }: { id: string; title: string }) {
  return (
    <Kanban.Card value={id}>
      <Kanban.Card.Handle isCursor aria-label='Переместить'>
        <GripVertical size={14} />
      </Kanban.Card.Handle>
      {title}
    </Kanban.Card>
  );
}
```

### Empty column

```tsx
import { Kanban } from '@mosuk/ui/components/Kanban';

export function EmptyTodo() {
  return (
    <Kanban.Empty className='text-sm text-zinc-500 py-6 text-center'>
      Нет задач
    </Kanban.Empty>
  );
}
```

### Overlay render prop

```tsx
import { Kanban } from '@mosuk/ui/components/Kanban';

export function BoardOverlay() {
  return (
    <Kanban.Overlay>
      {({ value }) => <div className='opacity-90 shadow-lg'>Card {value}</div>}
    </Kanban.Overlay>
  );
}
```

## Styling

| Часть | Как |
| --- | --- |
| `Kanban` | `className` — flex row, gap; `size` — масштаб UI |
| `Kanban.Column` | ширина колонки в `className` |
| `Kanban.Card` | карточка (border, padding) на Item |
| CSS vars kit | `--kanban-*` если есть в module — только на mosuk class, не на page wrapper |

`hasPlaceholder` — DOM placeholder, не переменные на родителе.

## API

### `Kanban<T>`

| Prop | Тип | Описание |
| --- | --- | --- |
| `kanban` | `UseKanbanReturn<T>` | обязателен |
| `size` | `number` | |
| `hasPlaceholder` | `boolean` | |
| `style` | `CSSProperties` | |
| `className` | `string` | |
| `children` | `ReactNode` | |
| … | `DndContextProps` кроме drag handlers | sensors, … |

### `useKanban<T>`

| Prop | Тип | Описание |
| --- | --- | --- |
| `value` | `T[]` | controlled |
| `defaultValue` | `T[]` | |
| `getItemValue` | `(item: T) => string` | |
| `getColumnId` | `(item: T) => string` | |
| `setColumnId` | `(item, columnId) => T` | |
| `onValueChange` | `(value: T[]) => void` | |

Return: `value`, `setValue`, `getItemsByColumnId`, `moveItem`, `reorderItem`, …

### `Kanban.Column` / `Header` / `Header.Count` / `Header.Actions` / `Body`

HTML attrs + `ref` на соответствующих parts (см. interfaces).

### `Kanban.CardList`

| Prop | Тип | Описание |
| --- | --- | --- |
| `columnId` | `string` | |
| `items` | `string[]` | ids в колонке |
| `children` | `ReactNode` | Cards |

### `Kanban.Card`

| Prop | Тип | Описание |
| --- | --- | --- |
| `value` | `string` | id |
| `isDisabled` | `boolean` | |
| `ref` | `Ref<HTMLDivElement>` | |
| … | `HTMLAttributes<HTMLDivElement>` | |

### `Kanban.Card.Handle`

| Prop | Тип | Описание |
| --- | --- | --- |
| `isCursor` | `boolean` | |
| … | `HTMLAttributes<HTMLDivElement>` | |

### `Kanban.DropIndicator`

| Prop | Тип | Описание |
| --- | --- | --- |
| `isActive` | `boolean` | |
| … | `HTMLAttributes<HTMLDivElement>` | |

### `Kanban.Empty`

`HTMLAttributes<HTMLDivElement>` + ref.

### `Kanban.Overlay`

Как `Sortable.Overlay`: `DragOverlayProps` + render children.

## Accessibility

- Заголовок колонки — текст в `Column.Header`; count — дополнение, не замена имени.
- Handles с `aria-label`; карточка — readable title.
- Keyboard DnD через dnd-kit sensors в `Kanban` props.

## Anti-patterns

### Bad

```tsx
<Kanban>
  <div className="column">…</div>
</Kanban>
```

### Good

```tsx
const kanban = useKanban({ … });
<Kanban kanban={kanban}>
  <Kanban.Column>…</Kanban.Column>
</Kanban>
```

### Bad

```tsx
<ul onDragEnd={move}>
  {tasks.map(…)}
</ul>
```

### Good

```tsx
<Kanban.CardList columnId='todo' items={ids}>
  {tasks.map((t) => (
    <Kanban.Card key={t.id} value={t.id}>{t.title}</Kanban.Card>
  ))}
</Kanban.CardList>
```