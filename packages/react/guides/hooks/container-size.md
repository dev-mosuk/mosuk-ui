# useContainerSize — agent guide

## Назначение

Брейкпоинты **контейнера** (ResizeObserver), не viewport. Для карточек, panes, `Resizable`.

## Import

```ts
import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
```

## Как подключить

1. `const ref = useRef<HTMLElement>(null)`.
2. `useContainerSize(ref)` в client component.
3. Provider не нужен.

## Анатомия

```tsx
'use client';

import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
import { useRef } from 'react';

export function Card() {
  const ref = useRef<HTMLDivElement>(null);
  const { isSm, size } = useContainerSize(ref);

  return (
    <div ref={ref} className='w-full max-w-xl'>
      {isSm ? <Compact /> : <Full />}
      <span>{size}</span>
    </div>
  );
}
```

## Как собрать (агент)

1. `get_component_docs` kind `hooks` slug `container-size`.
2. Ref на элемент с реальной шириной (`min-w-0` во flex).
3. Флаги `isXs`…`is7xl` + `size` enum — не выдумывайте свои px.

## Встроенные стили

Своих CSS vars у хука нет. Для чисто визуального адаптива рассмотрите `@container`.

## Пример

См. Anatomy; полный API — `get_component_docs`.

## Anti-patterns

- `useScreenSize` для узкой колонки в wide viewport
- ref на `w-0` элемент
- новый ref object каждый render

## Соседи

- `hooks/screen-size` — viewport
- `layout/resizable` — панели с изменяемой шириной