# HeroSheet

Import: `@mosuk/ui/blocks/HeroSheet`

Legacy (deprecated): `@mosuk/ui/blocks/hero-sheet` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';
```

## Когда использовать

- Мобильный или touch-first паттерн: крупный **Hero** и **Sheet**, который наезжает при скролле или жесте.
- Нужен синхронный прогресс открытия `0…1` для тени, радиуса и backdrop.
- Лендинг с «подтягиваемой» панелью контента (bottom / top / left / right).

Не подходит для модалки поверх страницы — используйте `Dialog` / `Drawer`.

## Anatomy

```tsx
<HeroSheet direction={HeroSheet.ENUMS.Direction.Bottom} variant={HeroSheet.ENUMS.Variant.Primary}>
  <HeroSheet.Hero>{/* сцена, медиа, заголовок */}</HeroSheet.Hero>
  <HeroSheet.Backdrop />
  <HeroSheet.Sheet as='main'>
    <HeroSheet.Sheet.Handle />
    {/* контент панели */}
  </HeroSheet.Sheet>
</HeroSheet>
```

| Слот | Роль |
| --- | --- |
| `HeroSheet` | Корень, провайдер жеста/скролла, CSS-переменная `--hero-sheet-progress`. |
| `HeroSheet.Hero` | Липкая hero-плоскость. |
| `HeroSheet.Backdrop` | Затемнение/blur по progress. |
| `HeroSheet.Sheet` | Скользящая панель. |
| `HeroSheet.Sheet.Handle` | Зона drag для pointer-жеста. |

## Usage

На корне выставляются `data-direction`, `data-variant`, `data-progress`, `data-swiping`. Для bottom-sheet часто стилизуют верхние углы Sheet через `var(--hero-sheet-progress)` на inline-стиле.

Режимы: `mode='default'` (снап по порогам) и `mode='free'`. Управление: `isOpen` / `onOpenChange`, `progress` / `onProgressChange`.

```tsx
'use client';

import classNames from 'classnames';
import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';
import type { CSSProperties } from 'react';

const sheetRadius =
  'calc(var(--radius-2xl) * min(1, max(0, (1 - var(--hero-sheet-progress)) / 0.1)))';

export default function ProductHero() {
  return (
    <HeroSheet
      direction={HeroSheet.ENUMS.Direction.Bottom}
      variant={HeroSheet.ENUMS.Variant.Primary}
    >
      <HeroSheet.Hero className={classNames('h-48', 'p-6')}>
        Обложка товара
      </HeroSheet.Hero>
      <HeroSheet.Backdrop />
      <HeroSheet.Sheet
        as='main'
        style={
          {
            borderTopLeftRadius: sheetRadius,
            borderTopRightRadius: sheetRadius,
          } satisfies CSSProperties
        }
        className={classNames('p-6')}
      >
        <HeroSheet.Sheet.Handle />
        <h1>Название</h1>
        <p>Описание и CTA</p>
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}
```

## Examples

### Bottom, controlled open

```tsx
'use client';

import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';
import { useState } from 'react';

export function ControlledSheet() {
  const [isOpen, setIsOpen] = useState(false);

  return (
  <HeroSheet isOpen={isOpen} onOpenChange={setIsOpen}>
      <HeroSheet.Hero>Hero</HeroSheet.Hero>
      <HeroSheet.Backdrop />
      <HeroSheet.Sheet>
        <HeroSheet.Sheet.Handle />
        Контент
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}
```

### Горизонтальный direction (left)

```tsx
'use client';

import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';

export function HorizontalHero() {
  return (
    <HeroSheet direction={HeroSheet.ENUMS.Direction.Left}>
      <HeroSheet.Hero>Галерея</HeroSheet.Hero>
      <HeroSheet.Backdrop />
      <HeroSheet.Sheet>
        <HeroSheet.Sheet.Handle />
        Детали
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}
```

### Disabled — без жеста

```tsx
'use client';

import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';

export function StaticHero() {
  return (
    <HeroSheet isDisabled>
      <HeroSheet.Hero>Только hero</HeroSheet.Hero>
      <HeroSheet.Sheet>
        <HeroSheet.Sheet.Handle />
        Фиксированная панель
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}
```

### Free mode и progress callback

```tsx
'use client';

import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';

export function ProgressSync() {
  return (
    <HeroSheet
      mode={HeroSheet.ENUMS.Mode.Free}
      onProgressChange={(p) => console.log('progress', p)}
    >
      <HeroSheet.Hero>Hero</HeroSheet.Hero>
      <HeroSheet.Backdrop />
      <HeroSheet.Sheet>
        <HeroSheet.Sheet.Handle />
        Sheet
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}
```

## Styling

**Props:** `direction`, `variant` (enum или строка), `className` на каждом слоте, полиморфный `as` на корне, Hero, Sheet, Handle.

**data-\*:** `data-direction`, `data-variant`, `data-progress`, `data-swiping` на корне.

**Классы:** `mosuk-hero-sheet`, `group/hero-sheet`; utilities `hero-sheet-direction-*`, `hero-sheet-variant-*`.

**CSS-переменные (основные):**

| Переменная | Назначение |
| --- | --- |
| `--hero-sheet-progress` | 0…1, прогресс открытия |
| `--hero-sheet-overlap` | Перекрытие hero и sheet |
| `--hero-sheet-stage-offset` | Горизонтальный stage |
| `--hero-sheet-bg` / `--hero-sheet-hero-bg` | Фоны |
| `--hero-sheet-shadow` / `--hero-sheet-shadow-color` | Тень по progress |
| `--hero-sheet-stick` | Sticky offset (внутренний) |
| `--hero-sheet-direction` / `--hero-sheet-variant` | Из utilities |

Тема: значения подстраиваются под `[data-theme='dark']` и `variant` secondary/tertiary.

## API

### `HeroSheet` (root)

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `direction` | `top \| left \| right \| bottom` | `bottom` | Ось жеста/скролла. |
| `variant` | `primary \| secondary \| tertiary` | `primary` | Стиль панели. |
| `mode` | `default \| free` | `default` | Снап vs свободный progress. |
| `openThreshold` | `number` | `0.3` | Порог открытия (default). |
| `closeThreshold` | `number` | `0.2` | Порог закрытия. |
| `progress` | `number` | — | Контролируемый 0…1. |
| `isOpen` | `boolean` | — | Контролируемое открытие. |
| `isDisabled` | `boolean` | `false` | Отключает взаимодействие. |
| `onOpenChange` | `(isOpen: boolean) => void` | — | Колбек открытия. |
| `onProgressChange` | `(progress: number) => void` | — | Колбек progress. |
| `as` | `ElementType` | `div` | Тег корня. |
| `className` | `string` | — | Последний в merge. |

### `HeroSheet.Hero`, `Backdrop`, `Sheet`, `Sheet.Handle`

Поддерживают `as`, `className`, стандартные DOM-props. Handle — pointer-события для drag (см. типы `HeroSheetSheetHandleProps`).

### `HeroSheet.ENUMS`

`Direction`, `Variant`, `Mode`.

## Accessibility

- Handle должен быть достаточно высоким для touch и иметь видимый affordance (полоска по умолчанию в стилях).
- При `isDisabled` убедитесь, что контент Sheet остаётся доступен скроллом страницы, если панель не должна блокировать чтение.
- Для controlled-сценариев синхронизируйте фокус: не ловите focus trap без необходимости — это не модалка.
- Hero с декоративным медиа: `alt` на изображениях внутри `HeroSheet.Hero`.

## Anti-patterns

### Плохо: Sheet без Handle на touch-устройстве

Пользователь не может открыть панель жестом.

### Хорошо

`<HeroSheet.Sheet.Handle />` внутри Sheet.

### Плохо: жёсткий border-radius без `--hero-sheet-progress`

Углы не синхронны с жестом.

### Хорошо

Динамический radius из примера Usage.

### Плохо: вкладывать Dialog внутрь Sheet для того же сценария

Два конкурирующих overlay.

### Хорошо

Выбрать один паттерн: HeroSheet для hero+panel или Dialog для модалки.