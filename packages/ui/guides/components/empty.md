# Empty — agent guide

## Назначение

Пустое состояние: Icon, Subject, Comment, Button на базе Card.

## Import

```ts
import { Empty } from '@mosuk/ui/components/Empty';
```

## Анатомия

```tsx
<Empty>
  <Empty.Icon><Inbox strokeWidth={1.5} /></Empty.Icon>
  <Empty.Subject>Нет данных</Empty.Subject>
  <Empty.Comment type="p3" variant="tertiary">…</Empty.Comment>
  <Empty.Button variant="primary" size={8}>Создать</Empty.Button>
</Empty>
```

## Как собрать (агент)

1. `get_component_docs` slug `empty`.
2. Текст только через `Empty.Subject` / `Empty.Comment`, не голый Typography.
3. Действия — `Empty.Button` (Button API).

### Bad

```tsx
<Empty><Typography type="h4">Title</Typography></Empty>
```

### Good

```tsx
<Empty><Empty.Subject type="h4">Title</Empty.Subject></Empty>
```

## Anti-patterns

- `--empty-icon` на wrapper
- Свой button вместо Empty.Button

## Соседи

- `kanban` → `Kanban.Empty` для колонки