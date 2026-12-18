# Table — agent guide

## Назначение

Списки, чат, таблицы — составные деревья; слоты не упрощай до одного div.

## Import

```ts
import { Table } from 'mosuk-ui/components/Table';
```

Большие списки в памяти (тысячи строк): `Virtualizer`, `TableLayout` и обёртка вокруг `Table` с `data-virtualized`. Пагинация с сервером и `Table.Body.LoadMore` — без virtualizer.

## Анатомия (как HeroUI)

`Table.Footer` — **layout-полоса под scroll** (summary, пагинация), **не** `<tfoot>`. Семантический `<tfoot>` внутри таблицы — `Table.Content.Foot` + `Table.Content.Foot.Column`.

```tsx
<Table>
  <Table.Scroll>
    <Table.Content aria-label='…'>
      <Table.Header />
      <Table.Body />
      <Table.Content.Foot>{/* редко: строка внутри table */}</Table.Content.Foot>
    </Table.Content>
  </Table.Scroll>
  <Table.Footer>{/* 1–N из M, кнопки страниц */}</Table.Footer>
</Table>
```

## Как собрать (агент)

1. `get_component_docs` slug `table` — Props и Example.
2. Footer pagination/summary — только `Table.Footer` **после** `Table.Scroll`.
3. `get_component_source_styles` при кастомном `className` на host.

## Anti-patterns

- `Table.Footer` внутри `Table.Content` (старое RAC-поведение удалено)
- `Table.Footer.Column` — use `Table.Content.Foot.Column` для tfoot
- Выдуманные compound-слоты

## Соседи

- `components/typography` → summary в footer