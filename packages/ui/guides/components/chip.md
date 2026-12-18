# Chip — agent guide

## Назначение

Компактный action-host: фильтры, pill-кнопки. Children: иконка + строка.

## Import

```ts
import { Chip } from '@mosuk/ui/components/Chip';
```

## Анатомия

```tsx
<Chip size={6} variant="primary"><Icon strokeWidth={2} />Метка</Chip>
```

## Как собрать

1. `get_component_docs` slug `chip`.
2. `variant`, `color`, `size`, `format`, `isActive` на host.
3. **Без** Typography внутри (как Button).

## Встроенные стили

Не `--chip-fill` на родителе. Не `text-zinc-*` вместо `color`/`variant`.

### Bad

```tsx
<Chip className="text-zinc-500"><Typography type="p5">X</Typography></Chip>
```

### Good

```tsx
<Chip variant="secondary" color="success">Успех</Chip>
```

## Anti-patterns

- Typography в children
- shrink-0 на каждой иконке
- disabled вместо isDisabled

## Соседи

- `button`, `badge`, `segment`
