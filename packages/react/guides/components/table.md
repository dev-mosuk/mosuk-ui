# Table — agent guide

## Назначение

Данные в react-aria Table: Header/Body/Row/Cell, Scroll, sort, resize, virtualize.

## Import

```ts
import { Table } from '@mosuk/ui/components/Table';
```

## Анатомия

```tsx
<Table>
  <Table.Scroll>
    <Table.Content aria-label="Таблица">
      <Table.Header>
        <Table.Header.Column isRowHeader id="name">Name</Table.Header.Column>
      </Table.Header>
      <Table.Body items={rows}>{(row) => (
        <Table.Body.Row id={row.id}>
          <Table.Body.Row.Cell>{row.name}</Table.Body.Row.Cell>
        </Table.Body.Row>
      )}</Table.Body>
    </Table.Content>
  </Table.Scroll>
</Table>
```

## Как собрать (агент)

1. `get_component_docs` slug `table` — полное дерево.
2. Всегда `Table.Scroll` → `Table.Content` с `aria-label`.
3. Виртуализация: `Virtualizer` + `data-virtualized` на `Table`.
4. Sortable: `Table.Header.Column.Sortable` внутри Column.

## Встроенные стили

`variant` на `Table`; sticky через prop `sticky` на Column/Cell.

### Bad

```tsx
<table><tbody>...</tbody></table>
```

### Good

```tsx
<Table><Table.Scroll><Table.Content aria-label="…">…</Table.Content></Table.Scroll></Table>
```

## Anti-patterns

- Нативная `<table>` вместо compound
- CSS vars table на внешнем div

## Соседи

- `virtualizer` — длинные списки в Table