# Sortable — agent guide

## Назначение

Reorder списка через dnd-kit: `Sortable` + `Sortable.Item` (+ Handle, Overlay).

## Import

```ts
import { Sortable } from '@mosuk/ui/components/Sortable';
```

## Анатомия

```tsx
<Sortable value={items} getItemValue={(i) => i.id} onValueChange={setItems}>
  {items.map((item) => (
    <Sortable.Item key={item.id} value={item.id}>{item.label}</Sortable.Item>
  ))}
  <Sortable.Overlay />
</Sortable>
```

## Как собрать (агент)

1. `get_component_docs` slug `sortable`.
2. `onValueChange` обязателен; `getItemValue` стабильные string id.
3. Стили карточек — `className` на Item, не vars на wrapper.

### Bad

```tsx
<ul draggable>{items.map(...)}</ul>
```

### Good

```tsx
<Sortable.Item value={id}>…</Sortable.Item>
```

## Соседи

- `kanban` — колонки + между колонками