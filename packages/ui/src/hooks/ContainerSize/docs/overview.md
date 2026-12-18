# useContainerSize

Import: `@mosuk/ui/hooks/ContainerSize`

Legacy (deprecated): `@mosuk/ui/hooks/container-size` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
```

## Когда использовать

- Нужны брейкпоинты **контейнера**, а не всего окна (container queries в логике React).
- Карточка, панель или `Resizable`-область меняет плотность UI при изменении ширины.
- Требуются флаги `isXs`, `isSm`, … `is7xl` относительно rem-шкалы kit.

Провайдер не требуется; нужен `RefObject` на наблюдаемый элемент.

## Как подключить

1. Создайте `ref` на host-элемент с ненулевой шириной.
2. Передайте ref в `useContainerSize(ref)` в клиентском компоненте.
3. Не импортируйте внутренние utilities без необходимости.

```tsx
'use client';

import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
import { useRef } from 'react';

export function ResponsiveCard() {
  const ref = useRef<HTMLDivElement>(null);
  const { isSm, size } = useContainerSize(ref);

  return (
    <div ref={ref} className='w-full max-w-xl'>
      {isSm ? <CompactCard /> : <FullCard />}
      <span>Размер контейнера: {size}</span>
    </div>
  );
}
```

## Usage

`ResizeObserver` следит за `contentRect.width`, пересчитывает `ContainerSize` и флаги min-width. До монтирования — дефолт `ThirteenXs` и false-флаги.

Enum: `useContainerSize.ENUMS.Size`.

## Examples

### Панель в split layout

```tsx
'use client';

import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
import { useRef } from 'react';

export function SidebarPanel() {
  const ref = useRef<HTMLAsideElement>(null);
  const { isMd } = useContainerSize(ref);

  return (
    <aside ref={ref} className='h-full min-w-0 flex-1 overflow-auto'>
      {isMd ? <DetailedNav /> : <IconNav />}
    </aside>
  );
}
```

### Таблица в узком контейнере

```tsx
'use client';

import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
import { useRef } from 'react';

export function TableHost() {
  const ref = useRef<HTMLDivElement>(null);
  const { isLg } = useContainerSize(ref);

  return (
    <div ref={ref}>
      {isLg ? <WideTable /> : <StackedList />}
    </div>
  );
}
```

### Отладка размера

```tsx
'use client';

import { useContainerSize } from '@mosuk/ui/hooks/ContainerSize';
import { useRef } from 'react';

export function DebugContainer() {
  const ref = useRef<HTMLDivElement>(null);
  const flags = useContainerSize(ref);

  return (
    <div ref={ref} className='resize overflow-auto border p-4'>
      <pre>{JSON.stringify({ size: flags.size, isSm: flags.isSm }, null, 2)}</pre>
    </div>
  );
}
```

## Styling

Собственных CSS-файлов у хука нет; для чисто визуальных кейсов рассмотрите `@container` в CSS.

## API

### `useContainerSize(ref): UseContainerSizeProps`

| Поле | Тип |
| --- | --- |
| `size` | `ContainerSize` |
| `is13xs` … `is7xl` | `boolean` — флаги min-width ступеней |

См. `ContainerMinWidthFlags` в типах для полного списка `is*`.

### `ContainerSize` enum

Ступени от `ThirteenXs` до крупных контейнерных размеров (`useContainerSize.ENUMS.Size`).

## Accessibility

При смене плотности не удаляйте без альтернативы функции, доступные только в «широком» режиме.

## Anti-patterns

### Плохо: ref на элемент без ширины

```tsx
<div ref={ref} className='w-0'>
```

Observer не даст осмысленный размер.

### Хорошо

`min-w-0` + flex child с реальной шириной родителя.

### Плохо: `useScreenSize` для карточки в сайдбаре

Ширина окна не отражает карточку.

### Хорошо

`useContainerSize`.

### Плохо: новый ref object каждый рендер

### Хорошо

`useRef` stable reference.