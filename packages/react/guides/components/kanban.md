# Kanban — agent guide

## Назначение

Доска задач: `useKanban` + `Kanban` compound (Column, CardList, Card, Overlay).

## Import

```ts
import { Kanban, useKanban } from '@mosuk/ui/components/Kanban';
```

## Анатомия

```tsx
const kanban = useKanban({ getItemValue, getColumnId, setColumnId, defaultValue: [] });

<Kanban kanban={kanban}>
  <Kanban.Column>
    <Kanban.Column.Header />
    <Kanban.Column.Body>
      <Kanban.CardList columnId="todo" items={ids}>
        <Kanban.Card value="id" />
      </Kanban.CardList>
    </Kanban.Column.Body>
  </Kanban.Column>
  <Kanban.Overlay />
</Kanban>
```

## Как собрать (агент)

1. `get_component_docs` slug `kanban`.
2. Без `kanban` prop корень не работает — всегда `useKanban`.
3. `CardList` требует `columnId` + `items` (ids).

### Bad

```tsx
<Kanban><div className="column" /></Kanban>
```

### Good

```tsx
<Kanban kanban={kanban}>…</Kanban>
```

## Соседи

- `sortable` — один список
- `empty` — маркетинговое пустое состояние страницы