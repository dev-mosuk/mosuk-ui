# ColorPicker

Import: `@mosuk/ui/components/ColorPicker`

Legacy (deprecated): `@mosuk/ui/components/color-picker` — тот же API, предпочитайте PascalCase.

```tsx
import { ColorPicker, parseColor, getColorChannels } from '@mosuk/ui/components/ColorPicker';
```

## Когда использовать

- Единый контролируемый `Color` с поповером: триггер + панель `ColorArea` / `ColorSlider` / `ColorField`.
- Выбор цвета в форме, редакторе, настройках без переписывания RAC state.
- Когда нужны `parseColor` / `getColorChannels` из одного entry (реэкспорт kit).

Не заменяйте picker только `ColorSwatchPicker`, если нужны произвольные каналы и area.

## Anatomy

```tsx
import { ColorPicker } from '@mosuk/ui/components/ColorPicker';

<ColorPicker value={color} onChange={setColor}>
  <ColorPicker.Trigger aria-label='Цвет'>{/* ColorSwatch, текст */}</ColorPicker.Trigger>
  <ColorPicker.Popover placement='bottom left'>
    {/* ColorArea, ColorSlider, ColorField */}
  </ColorPicker.Popover>
</ColorPicker>
```

| Часть | Роль |
| --- | --- |
| `ColorPicker` | RAC color state + `DialogTrigger` wrapper (`mosuk-color-picker`) |
| `ColorPicker.Trigger` | Кнопка открытия (`Button` RAC) |
| `ColorPicker.Popover` | Плавающая панель (`Popover` RAC) |

Алиас: `ColorPicker.Root` === `ColorPicker`.

## Usage

```tsx
'use client';

import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('#7c3aed'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <ColorPicker.Trigger aria-label='Выбор цвета'>
        <ColorSwatch color={color} size='lg' />
      </ColorPicker.Trigger>
      <ColorPicker.Popover>
        <div className='flex flex-col gap-3 p-3'>
          <ColorArea className='h-32 w-56'>
            <ColorArea.Thumb />
          </ColorArea>
          <ColorSlider channel='hue' className='w-56'>
            <ColorSlider.Track>
              <ColorSlider.Thumb />
            </ColorSlider.Track>
          </ColorSlider>
        </div>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}
```

## Examples

### Минимальный триггер

```tsx
'use client';

import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('#22c55e'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <ColorPicker.Trigger aria-label='Цвет'>
        <ColorSwatch color={color} />
      </ColorPicker.Trigger>
      <ColorPicker.Popover>
        <p className='px-2 text-sm'>Добавьте ColorArea в панель</p>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}
```

### Placement

```tsx
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('#f97316')}>
      <ColorPicker.Trigger aria-label='Цвет'>
        <ColorSwatch color={parseColor('#f97316')} />
      </ColorPicker.Trigger>
      <ColorPicker.Popover placement='top end'>
        <div className='p-2 text-sm'>Панель сверху справа</div>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}
```

### Неуправляемый default

```tsx
import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('#7c3aed')}>
      <ColorPicker.Trigger aria-label='Цвет'>
        <ColorSwatch color={parseColor('#7c3aed')} size='lg' />
      </ColorPicker.Trigger>
      <ColorPicker.Popover>
        <ColorArea className='h-32 w-56'>
          <ColorArea.Thumb />
        </ColorArea>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}
```

### Disabled

```tsx
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';

export default function Example() {
  const color = parseColor('#64748b');

  return (
    <ColorPicker value={color} isDisabled>
      <ColorPicker.Trigger aria-label='Цвет'>
        <ColorSwatch color={color} />
      </ColorPicker.Trigger>
      <ColorPicker.Popover>…</ColorPicker.Popover>
    </ColorPicker>
  );
}
```

## Styling with props vs classes, data-*, CSS variables, className

### Пропы

| Prop | Где | Назначение |
| --- | --- | --- |
| `value` / `defaultValue` / `onChange` | `ColorPicker` | RAC `Color` |
| `isDisabled` | `ColorPicker` | блокирует trigger и детей |
| `placement` | `Popover` | default `'bottom left'` |
| `className` | `ColorPicker` | обёртка триггера (div внутри DialogTrigger) |
| `className` | `Trigger`, `Popover` | частичные стили kit |

### data-*

| Атрибут | Где | Кто |
| --- | --- | --- |
| `data-focus-visible` | Trigger | RAC Button |
| `data-disabled` | Trigger | RAC |
| `data-entering` / `data-exiting` | Popover | RAC transition |
| на дочерних Area/Slider | — | их документация |

### CSS-переменные (popover tokens)

Объявлены в модуле на `:root` и `[data-theme='dark']` — **не** выставляются React props:

| Переменная | Светлая тема | Тёмная |
| --- | --- | --- |
| `--color-picker-popover-bg` | `var(--color-white)` | `var(--color-zinc-950)` |
| `--color-picker-popover-color` | `var(--color-black)` | `var(--color-white)` |
| `--color-picker-popover-border` | `var(--color-zinc-100)` | `var(--color-zinc-900)` |
| `--color-picker-popover-radius` | `var(--radius-xl)` | то же |
| `--color-picker-popover-shadow` | shadow token | `0 0 #0000` |

Кастомизация темы popover: переопределите эти переменные на `:root` или контейнере с темой, **не** inline на `ColorPicker` root.

Дополнительно Popover использует `var(--trigger-anchor-point)` (RAC overlay).

### className

- Не задавайте `background` popover через utility на `ColorPicker` root — стили на `ColorPicker.Popover`.
- Trigger прозрачный by design; swatch даёт цвет.

## API

### ColorPicker

| Prop | Тип |
| --- | --- |
| `value` / `defaultValue` | `Color` |
| `onChange` | `(value: Color) => void` |
| `isDisabled` | `boolean` |
| `className` | `string` на wrapper |
| `children` | Trigger + Popover |

RAC props: `colorSpace`, `defaultColorSpace`, etc.

### ColorPicker.Trigger

| Prop | Тип |
| --- | --- |
| `className` | `string` |
| `children` | `ReactNode` |
| Button RAC props | `onPress`, `aria-label`, … |

### ColorPicker.Popover

| Prop | Тип | Default |
| --- | --- | --- |
| `placement` | `Placement` | `'bottom left'` |
| `className` | `string` | — |
| `children` | `ReactNode` | панель |

### Re-exports

`parseColor`, `getColorChannels` from `react-aria-components`; types `Color`, `ColorChannel`, `ColorFormat`, `ColorSpace` from `react-stately/Color`.

## Accessibility

- `aria-label` на `ColorPicker.Trigger` обязателен, если нет видимого текстового label.
- Popover — modal dialog pattern RAC; focus trap внутри открытой панели.
- `isDisabled` на picker отключает открытие; не полагайтесь только на `disabled` на кастомной кнопке вне `Trigger`.

## Anti-patterns

### Bad

```tsx
<ColorPicker value={color} onChange={setColor} style={{ ['--color-picker-popover-bg' as string]: '#111' }}>
```

### Good

```tsx
<ColorPicker value={color} onChange={setColor}>
  <ColorPicker.Popover className='…'>
```

или глобально:

```css
:root {
  --color-picker-popover-bg: var(--color-zinc-950);
}
```

### Bad

```tsx
<button onClick={() => setOpen(true)}>
  <ColorSwatch color={color} />
</button>
```

### Good

```tsx
<ColorPicker value={color} onChange={setColor}>
  <ColorPicker.Trigger aria-label='Цвет'>
    <ColorSwatch color={color} />
  </ColorPicker.Trigger>
</ColorPicker>
```