# Table

Импорт:

```tsx
import { Table } from '@mosuk/ui/components/Table';
```

Устаревший путь (deprecated): `@mosuk/ui/components/table`.

## Когда использовать

- Табличные данные с сортировкой, ресайзом колонок, sticky header, load more.
- Виртуализация — `Virtualizer` + `Table data-virtualized`.
- Footer-слот под scroll viewport — `Table.Footer`.

## Anatomy

Из `index.ts`:

```tsx
<Table variant="primary" data-virtualized>
  <Table.Scroll isResizable>
    <Table.Content aria-label="…">
      <Table.Header isSticky>
        <Table.Header.Column id="name" isRowHeader>
          Name
          <Table.Header.Column.Sortable />
          <Table.Header.Column.Resizer />
        </Table.Header.Column>
      </Table.Header>
      <Table.Body items={rows}>
        {(row) => (
          <Table.Body.Row id={row.id}>
            <Table.Body.Row.Cell />
          </Table.Body.Row>
        )}
      </Table.Body>
      <Table.Content.Foot>
        <Table.Content.Foot.Column />
      </Table.Content.Foot>
    </Table.Content>
  </Table.Scroll>
  <Table.Body.LoadMore>
    <Table.Body.LoadMore.Content />
  </Table.Body.LoadMore>
  <Table.Footer />
</Table>
```

Полное дерево:

- `Table` — `ENUMS.Variant`, `ENUMS.StickyEdge`
- `Table.Scroll`
- `Table.Content` → `Foot` → `Column`
- `Table.Header` → `Column` → `Sortable`, `Resizer`
- `Table.Body` → `Row` → `Cell`, `Collection`; `LoadMore` → `Content`
- `Table.Footer`

## Usage

```tsx
import classNames from 'classnames';
import { Table } from '@mosuk/ui/components/Table';

type Row = { id: string; name: string; role: string };

const rows: Row[] = […];

export default function UsersTable() {
  return (
    <Table className={classNames('w-full')}>
      <Table.Scroll>
        <Table.Content aria-label='Пользователи'>
          <Table.Header>
            <Table.Header.Column id='name' isRowHeader>
              Имя
            </Table.Header.Column>
            <Table.Header.Column id='role'>Роль</Table.Header.Column>
          </Table.Header>
          <Table.Body items={rows}>
            {(row) => (
              <Table.Body.Row id={row.id}>
                <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
                <Table.Body.Row.Cell>{row.role}</Table.Body.Row.Cell>
              </Table.Body.Row>
            )}
          </Table.Body>
        </Table.Content>
      </Table.Scroll>
    </Table>
  );
}
```

## Examples

### Sortable column

```tsx
import { Table } from '@mosuk/ui/components/Table';

export function SortableHeader() {
  return (
    <Table.Header.Column id='price' allowsSorting>
      Цена
      <Table.Header.Column.Sortable />
    </Table.Header.Column>
  );
}
```

### Sticky column

```tsx
import { Table } from '@mosuk/ui/components/Table';

export function StickyNameCell({ children }: { children: React.ReactNode }) {
  return (
    <Table.Body.Row.Cell sticky={Table.ENUMS.StickyEdge.Start}>
      {children}
    </Table.Body.Row.Cell>
  );
}
```

### Load more

```tsx
import { Table } from '@mosuk/ui/components/Table';

export function MoreRow({ onLoad }: { onLoad: () => void }) {
  return (
    <Table.Body.LoadMore onPress={onLoad}>
      <Table.Body.LoadMore.Content>Показать ещё</Table.Body.LoadMore.Content>
    </Table.Body.LoadMore>
  );
}
```

### Resizable scroll

```tsx
import { Table } from '@mosuk/ui/components/Table';

export default function ResizableTable({ children }: { children: React.ReactNode }) {
  return (
    <Table>
      <Table.Scroll isResizable>{children}</Table.Scroll>
    </Table>
  );
}
```

## Styling

| Host | Props / attrs | `className` |
| --- | --- | --- |
| `Table` | `variant`, `data-virtualized` | layout, border-radius снаружи |
| `Table.Scroll` | `isResizable` | overflow wrapper |
| `Table.Content` | RAC Table | высота viewport при virtualize |
| `Table.Header.Column` | `sticky`, `isSortable` | ширина через RAC `width` / `minWidth` |
| `Table.Body.Row.Cell` | `sticky` | выравнивание текста |

CSS variables — в модулях Table (`--table-*` по variant/sticky); **не** задавать на внешнем layout-div. Конкретные токены следуют `data-variant` на `Table` и sticky data-атрибутам kit.

Utilities в `styles/utilities.css` (table-variant-*) — дублируют `variant` prop.

## API

### `Table`

| Prop | Тип | Описание |
| --- | --- | --- |
| `ref` | `Ref<HTMLDivElement>` | |
| `variant` | TableVariant | |
| `data-virtualized` | `boolean` | с `Virtualizer` |
| `style` | `CSSProperties` | |
| `className` | `string` | |
| `children` | `ReactNode` | |

### `Table.Scroll`

| Prop | Тип | Описание |
| --- | --- | --- |
| `ref` | `Ref<HTMLDivElement>` | |
| `isResizable` | `boolean` | |
| `style` | `CSSProperties` | |
| `className` | `string` | |
| `onResizeStart` | ResizableTableContainer | |
| `onResize` | | |
| `onResizeEnd` | | |
| `children` | `ReactNode` | |

### `Table.Content`

Тип `RacTableProps` (react-aria Table): `aria-label`, selection, sort descriptor, … + `children`.

### `Table.Content.Foot` / `Foot.Column`

`TableContentFootProps`: RAC footer без children + `children`. `Foot.Column`: `RacCellProps`.

### `Table.Header`

`TableHeaderProps<T>`: `isSticky?` + `RacTableHeaderProps<T>`.

### `Table.Header.Column`

| Prop | Тип | Описание |
| --- | --- | --- |
| `sticky` | StickyEdge | |
| `isSortable` | `boolean` | |
| `isArrowNavigation` | `boolean` | |
| … | `RacColumnProps` без allowsSorting/allowsArrowNavigation | id, width, … |

### `Table.Header.Column.Sortable`

| Prop | Тип | Описание |
| --- | --- | --- |
| `ref` | `Ref<HTMLSpanElement>` | |
| `sortDirection` | SortDirection | |
| `showIndicator` | `boolean` | |
| `className` | `string` | |
| `indicator` | `ReactNode` | |
| `children` | `ReactNode` | |
| … | `HTMLAttributes<HTMLSpanElement>` | |

### `Table.Header.Column.Resizer`

`RacColumnResizerProps`.

### `Table.Body`

`RacTableBodyProps<T>`.

### `Table.Body.Row`

`RacRowProps<T>`.

### `Table.Body.Row.Cell`

| Prop | Тип | Описание |
| --- | --- | --- |
| `sticky` | StickyEdge | |
| `isArrowNavigation` | `boolean` | |
| … | `RacCellProps` | |

### `Table.Body.Row.Collection`

`CollectionProps<T>`.

### `Table.Body.LoadMore`

`RacTableLoadMoreItemProps`.

### `Table.Body.LoadMore.Content`

| Prop | Тип | Описание |
| --- | --- | --- |
| `ref` | `Ref<HTMLDivElement>` | |
| `className` | `string` | |
| `children` | `ReactNode` | |
| … | `HTMLAttributes<HTMLDivElement>` | |

### `Table.Footer`

`HTMLAttributes<HTMLDivElement>` + `children`.

## Accessibility

- Обязательный `aria-label` (или labelledby) на `Table.Content`.
- `isRowHeader` на первой колонке; сортировка — индикатор + направление в RAC.
- Load more — фокусируемая строка через RAC `onPress`.

## Anti-patterns

### Bad

```tsx
<div className="[--table-row-height:48px]">
  <Table>…</Table>
</div>
```

### Good

```tsx
<Table variant="primary">…</Table>
```

### Bad

```tsx
<table>
  <tr><td>…</td></tr>
</table>
```

### Good

```tsx
<Table>
  <Table.Scroll>
    <Table.Content aria-label="…">…</Table.Content>
  </Table.Scroll>
</Table>
```