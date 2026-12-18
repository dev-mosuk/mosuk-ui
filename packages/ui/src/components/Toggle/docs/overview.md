# Toggle

Переключатель представления или режима: сегмент с подвижным indicator на Base UI Tabs. Каждый пункт — `Toggle.Button` (внутри `Button`), позиция подложки — `Toggle.Indicator`.

Импорт: `import { Toggle } from '@mosuk/ui/components/Toggle';`  
Legacy (deprecated): `@mosuk/ui/components/toggle`.

## Когда использовать

- 2–6 взаимоисключающих опций с подсветкой активного (`value` / `onChange`).
- Toolbar переключения вида (сетка / список / таблица) или фильтра без полноценных `Tabs` со панелями.
- Нужен горизонтальный scroll длинного ряда с автоскроллом к активному пункту.

Для «вкладок с контентом» ниже — `Tabs`. Для залитого трека как iOS — чаще `Segment`.

## Anatomy

Из `index.ts`:

```tsx
<Toggle>
  <Toggle.Button value={…} />
  <Toggle.Indicator />
</Toggle>
```

## Usage

```tsx
'use client';

import { LayoutGrid, List } from 'lucide-react';
import { Toggle } from '@mosuk/ui/components/Toggle';
import { useState } from 'react';

export default function ViewToggle() {
  const [view, setView] = useState('grid');

  return (
    <Toggle value={view} onChange={setView} variant="primary">
      <Toggle.Button value="grid">
        <LayoutGrid strokeWidth={1.5} />
        Сетка
      </Toggle.Button>
      <Toggle.Button value="list">
        <List strokeWidth={1.5} />
        Список
      </Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}
```

## Examples

### Контролируемое значение (toolbar)

См. `demo/main.md` — тот же сценарий с тремя иконками.

### Вертикальный список опций

```tsx
import { Toggle } from '@mosuk/ui/components/Toggle';

export function VerticalToggle() {
  return (
    <Toggle orientation="vertical" defaultValue="a" variant="secondary">
      <Toggle.Button value="a">Пункт A</Toggle.Button>
      <Toggle.Button value="b">Пункт B</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}
```

### Вариант `outline`

```tsx
import { Toggle } from '@mosuk/ui/components/Toggle';

export function OutlineToggle() {
  return (
    <Toggle variant="outline" defaultValue="1">
      <Toggle.Button value="1">Один</Toggle.Button>
      <Toggle.Button value="2">Два</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}
```

### Размер кнопок через `size` на корне

```tsx
import { Toggle } from '@mosuk/ui/components/Toggle';

export function CompactToggle() {
  return (
    <Toggle size={7} defaultValue="x">
      <Toggle.Button value="x">X</Toggle.Button>
      <Toggle.Button value="y">Y</Toggle.Button>
      <Toggle.Indicator />
    </Toggle>
  );
}
```

## Styling

### Props вместо самодельных классов

`variant` на `Toggle` задаёт палитру indicator и активного текста. Не перекрашивайте `.mosuk-toggle-button` utility-цветами вместо `Toggle.Button` props.

### data-*

| Узел | Атрибуты |
| --- | --- |
| `Toggle` (Tabs.List) | `data-variant`, `data-size` |
| `Toggle.Button` | наследует `Button` data-* + Tabs selection |
| `Toggle.Indicator` | `data-active` (есть layout) |

### CSS variables

Токены `--toggle-*` объявлены в `Toggle/styles/styles.module.css`. Потребитель **не** задаёт их на обёртке страницы.

| Переменная | Где объявлена | Кто задаёт |
| --- | --- | --- |
| `--toggle-bg` | module `:root` / variant | kit CSS |
| `--toggle-border` | module | kit CSS |
| `--toggle-padding` | module | kit CSS |
| `--toggle-radius` | module | kit CSS |
| `--toggle-color` | module | kit CSS |
| `--toggle-active-color` | module | kit CSS |
| `--toggle-indicator-bg` | module | kit CSS |
| `--toggle-indicator-border` | module | kit CSS |
| `--toggle-indicator-shadow` | module | kit CSS |
| `--toggle-indicator-radius` | module | kit CSS |
| `--toggle-orientation` | `utilities.css` | `@utility toggle-orientation-*` |
| `--toggle-variant` | `utilities.css` | `@utility toggle-variant-*` |
| `--active-tab-left` | используется indicator | `Toggle.Indicator` inline `style` |
| `--active-tab-top` | то же | `Toggle.Indicator` |
| `--active-tab-width` | то же | `Toggle.Indicator` |
| `--active-tab-height` | то же | `Toggle.Indicator` |
| `--button-radius` | внутри `.toggle .button` | kit связывает с `--toggle-radius` |

### className

На корне — `w-fit`, ограничение ширины scroll-ряда. На кнопках — layout; default `Button` внутри — `variant='ghost'`.

## API

### Toggle

| Prop | Тип |
| --- | --- |
| `as` | `C` (default `'div'`, на Tabs.List) |
| `ref` | `Ref<any>` |
| `size` | `number` (контекст для `Toggle.Button`) |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline'` (default `'primary'`) |
| `orientation` | `'horizontal' \| 'vertical'` (default `'horizontal'`) |
| `activateOnFocus` | `boolean \| undefined` |
| `loopFocus` | `boolean \| undefined` |
| `value` | `any \| null` |
| `defaultValue` | `any \| null` |
| `onChange` | `(value: any) => void` |
| `className` | `string` |
| `style` | `CSSProperties` |
| `onClickCapture` | `MouseEventHandler<any>` |
| `children` | `ReactNode` |

Плюс атрибуты `as`, кроме коллизий.

### Toggle.Button

| Prop | Тип |
| --- | --- |
| `value` | `any` (обязательный) |
| … | все поля `Button.Props<C>` (`as`, `size`, `variant`, `press`, `isDisabled`, `children`, …) |

По умолчанию внутри: `variant='ghost'`, `press='none'`; `size` наследуется из `Toggle` context.

### Toggle.Indicator

| Prop | Тип |
| --- | --- |
| `as` | `C` (default `'span'`) |
| `ref` | `Ref<any>` |
| `className` | `string` |
| `style` | `CSSProperties` |

Плюс атрибуты `as`, кроме коллизий. `role='presentation'`.

## Accessibility

- Реализация на Base UI Tabs: roving focus, keyboard между `Toggle.Button`.
- `activateOnFocus` / `loopFocus` пробрасываются на `Tabs.List`.
- Indicator декоративный (`role='presentation'`), не фокусируется.

## Anti-patterns

### Bad

```tsx
<div className="toolbar" style={{ ['--toggle-indicator-bg' as string]: '#333' }}>
  <Toggle defaultValue="a">
    <Toggle.Button value="a">A</Toggle.Button>
    <Toggle.Indicator />
  </Toggle>
</div>
```

### Good

```tsx
<Toggle variant="secondary" defaultValue="a">
  <Toggle.Button value="a">A</Toggle.Button>
  <Toggle.Indicator />
</Toggle>
```

### Bad

```tsx
<Toggle value={v} onChange={setV}>
  <button type="button" onClick={() => setV('x')}>
    X
  </button>
</Toggle>
```

### Good

```tsx
<Toggle value={v} onChange={setV}>
  <Toggle.Button value="x">X</Toggle.Button>
  <Toggle.Indicator />
</Toggle>
```