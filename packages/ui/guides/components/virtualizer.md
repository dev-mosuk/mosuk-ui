# Virtualizer — agent guide

## Назначение

Re-export RAC Virtualizer + `TableLayout`, `ListLayout`, `GridLayout` для длинных коллекций.

## Import

```ts
import {
  Virtualizer,
  TableLayout,
  VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS,
} from '@mosuk/ui/components/Virtualizer';
import { Table } from '@mosuk/ui/components/Table';
```

## Анатомия

```tsx
<Virtualizer layout={TableLayout} layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}>
  <Table data-virtualized>...</Table>
</Virtualizer>
```

## Как собрать (агент)

1. `get_component_docs` slug `virtualizer`.
2. Задайте высоту на `Table.Content` (`h-*`, `overflow-auto`).
3. `data-virtualized` на `Table`.

## Встроенные стили

Собственных mosuk CSS vars у обёртки нет. Viewport — `className` на `Table.Content` (`h-64`, `overflow-auto`).

### Bad

```tsx
<Virtualizer layout={TableLayout}>
  <motion.div>{rows.map(...)}</motion.div>
</Virtualizer>
```

### Good

```tsx
<Virtualizer layout={TableLayout} layoutOptions={VIRTUALIZER_TABLE_DEFAULT_LAYOUT_OPTIONS}>
  <Table data-virtualized>
    <Table.Scroll>
      <Table.Content aria-label="Список" className="h-64 overflow-auto">
        …
      </Table.Content>
    </Table.Scroll>
  </Table>
</Virtualizer>
```

## Anti-patterns

- 10k строк без Virtualizer
- Virtualizer вокруг произвольного div вместо Table
- Забытый `aria-label` на Content

## Соседи

- `table` — разметка данных