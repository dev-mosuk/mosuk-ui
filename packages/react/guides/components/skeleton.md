# Skeleton — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/components/Skeleton';
```

## Анатомия

```tsx
import { Skeleton } from '@mosuk/ui/components/Skeleton';

<Skeleton />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `skeleton` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. Styling host: `get_component_docs` и `dist/docs/.../overview.md` § Styling; `className` — только layout, без CSS vars на родителе.

## Встроенные стили / children

`animation`, `variant` → `data-*`. `--skeleton-bg` / `--skeleton-shimmer` только на host Skeleton, не на wrapper.

### Bad

```tsx
<div style={{ ['--skeleton-bg' as string]: '#eee' }}>
  <Skeleton className="h-4 w-full" />
</div>
```

### Good

```tsx
<Skeleton variant="secondary" className="h-4 w-full rounded-full" />
```

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function Example() {
  return (
    <div className={classNames('flex flex-col', 'w-full max-w-md', 'gap-3')}>
      <Skeleton className={classNames('w-2/5 h-5', 'rounded-full')} />
      <Skeleton className={classNames('w-full h-4', 'rounded-full')} />
      <Skeleton className={classNames('w-4/5 h-4', 'rounded-full')} />
      <Skeleton className={classNames('w-3/5 h-4', 'rounded-full')} />
    </div>
  );
}
```

## Anti-patterns

- Копия исходников @mosuk/ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- —
