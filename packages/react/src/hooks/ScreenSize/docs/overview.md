# useScreenSize

Import: `@mosuk/ui/hooks/ScreenSize`

Legacy (deprecated): `@mosuk/ui/hooks/screen-size` — тот же API, предпочитайте PascalCase-pуть.

```tsx
import { useScreenSize } from '@mosuk/ui/hooks/ScreenSize';
```

## Когда использовать

- Нужно знать текущий брейкпоинт viewport и флаги `isMobile` / `isTablet` / `isDesktop`.
- Адаптивная логика в клиентских компонентах (условный рендер, не CSS-only).
- Согласованность с системой размеров kit (`ScreenSize` enum).

Провайдер не требуется. На SSR начальное значение — `TwoXs` до гидратации.

## Как подключить

1. Импортируйте `useScreenSize` в `'use client'` компоненте.
2. Вызовите без аргументов.
3. Не импортируйте внутренние constants/utilities, если не нужны низкоуровневые хелперы (`resolveScreenSizeWidth` экспортируется публично).

```tsx
'use client';

import { useScreenSize } from '@mosuk/ui/hooks/ScreenSize';

export function AdaptiveHint() {
  const { isMobile, size } = useScreenSize();

  if (isMobile) {
    return <p>Компактный режим ({size})</p>;
  }

  return <p>Десктоп ({size})</p>;
}
```

## Usage

Хук подписывается на `matchMedia` для min-width брейкпоинтов kit. Возвращает `size` и категории. Enum: `useScreenSize.ENUMS.Size` (`ScreenSize`).

## Examples

### Условный layout

```tsx
'use client';

import { useScreenSize } from '@mosuk/ui/hooks/ScreenSize';

export function Columns() {
  const { isDesktop } = useScreenSize();
  return (
    <div className={isDesktop ? 'grid grid-cols-2' : 'flex flex-col'}>
      <aside>Фильтры</aside>
      <main>Контент</main>
    </div>
  );
}
```

### Переключение по `size`

```tsx
'use client';

import { useScreenSize, ScreenSize } from '@mosuk/ui/hooks/ScreenSize';

export function StepperDensity() {
  const { size } = useScreenSize();
  const compact =
    size === ScreenSize.Xs ||
    size === ScreenSize.TwoXs ||
    size === ScreenSize.ThreeXs;

  return compact ? <CompactStepper /> : <FullStepper />;
}
```

### Флаги категорий

```tsx
'use client';

import { useScreenSize } from '@mosuk/ui/hooks/ScreenSize';

export function Toolbar() {
  const { isTablet, isMobile } = useScreenSize();

  if (isMobile) return <MobileToolbar />;
  if (isTablet) return <TabletToolbar />;
  return <DesktopToolbar />;
}
```

## Styling

Собственных CSS-файлов у хука нет; для чисто визуальной адаптации предпочитайте media queries и container queries.

## API

### `useScreenSize(): UseScreenSizeProps`

| Поле | Тип | Описание |
| --- | --- | --- |
| `size` | `ScreenSize` | Текущий брейкпоинт. |
| `isMobile` | `boolean` | Мобильная категория. |
| `isTablet` | `boolean` | Планшет. |
| `isDesktop` | `boolean` | Десктоп. |

`ScreenSize` — enum шагов от `ThreeXs` … до крупных desktop (см. `useScreenSize.ENUMS.Size`).

### Доп. экспорты

| Символ | Назначение |
| --- | --- |
| `resolveScreenSizeWidth(widthPx)` | Классификация ширины в px. |
| `getScreenSizeCategoryFlags(size)` | Флаги по enum. |

## Accessibility

- Не скрывайте единственный способ выполнить действие только на «desktop» — дублируйте в mobile UI.
- Если меняете структуру DOM по `isMobile`, сохраняйте порядок фокуса.

## Anti-patterns

### Плохо: дублировать свои брейкпоинты в px

```tsx
const mobile = window.innerWidth < 768;
```

### Хорошо

```tsx
const { isMobile } = useScreenSize();
```

### Плохо: вызывать в Server Component

### Хорошо

Client boundary.

### Плохо: рендерить тяжёлый виджет дважды и переключать display

### Хорошо

Условный рендер или CSS, осознанно.