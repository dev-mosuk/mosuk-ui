# Badge — agent guide

## Назначение

Обёртка trigger + индикатор `Badge.Dot` (точка или число).

## Import

```ts
import { Badge } from '@mosuk/ui/components/Badge';
```

## Анатомия

```tsx
<Badge><Button …/><Badge.Dot>3</Badge.Dot></Badge>
```

## Как собрать

1. Badge — layout (`relative`).
2. Стили точки: `Badge.Dot` props `variant`, `size`, `placement`.
3. aria-label на реальной кнопке для счётчика.

## Встроенные стили

Не `--badge-dot-bg` на родителе.

### Bad

```tsx
<Badge.Dot className="bg-red-500" />
```

### Good

```tsx
<Badge.Dot variant="primary">3</Badge.Dot>
```

## Anti-patterns

- Badge как кнопка без focusable child
- Кастомный absolute div вместо Dot

## Соседи

- `button`, `chip`
