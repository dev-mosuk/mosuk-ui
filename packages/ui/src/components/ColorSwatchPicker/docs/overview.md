# ColorSwatchPicker

Import: `@mosuk/ui/components/ColorSwatchPicker`

Legacy (deprecated): `@mosuk/ui/components/color-swatch-picker` — тот же API, предпочитайте PascalCase.

```tsx
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';
```

## Когда использовать

- Выбор одного цвета из фиксированного набора пресетов (бренд, тема, highlight).
- Компактная палитра вместо полного `ColorPicker`, когда произвольный цвет не нужен.
- Список swatch в grid или вертикальный stack (`layout`).

Для произвольного цвета и каналов — `ColorPicker` + `ColorArea` / `ColorSlider`.

## Anatomy

```tsx
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';

<ColorSwatchPicker value={color} onChange={setColor} aria-label='Палитра'>
  {PRESETS.map((hex) => (
    <ColorSwatchPicker.Item key={hex} color={parseColor(hex)}>
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
  ))}
</ColorSwatchPicker>
```

| Часть | Роль |
| --- | --- |
| `ColorSwatchPicker` | RAC группа выбора, layout/size/variant |
| `ColorSwatchPicker.Item` | Один вариант цвета |
| `ColorSwatchPicker.Swatch` | Заливка внутри item |
| `ColorSwatchPicker.Indicator` | Маркер выбора (default: Check) |

Enums: `ColorSwatchPicker.ENUMS.Layout`, `.Size`, `.Variant`.

## Usage

```tsx
'use client';

import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';
import { Check } from 'lucide-react';
import { useState } from 'react';

const HEX = ['#ef4444', '#f97316', '#3b82f6', '#8b5cf6'] as const;

export default function Example() {
  const [color, setColor] = useState(parseColor('#3b82f6'));

  return (
    <ColorSwatchPicker value={color} onChange={setColor} aria-label='Палитра'>
      {HEX.map((hex, index) => (
        <ColorSwatchPicker.Item key={index} color={parseColor(hex)}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator>
            <Check strokeWidth={2} className='size-3' />
          </ColorSwatchPicker.Indicator>
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}
```

## Examples

### Stack и square

```tsx
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';

const colors = ['#22c55e', '#eab308', '#ef4444'].map((h) => parseColor(h));

export default function Example() {
  return (
    <ColorSwatchPicker
      defaultValue={colors[0]}
      layout='stack'
      variant='square'
      size='sm'
      aria-label='Статусы'
    >
      {colors.map((c, i) => (
        <ColorSwatchPicker.Item key={i} color={c}>
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      ))}
    </ColorSwatchPicker>
  );
}
```

### Крупные swatch

```tsx
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';

export default function Example() {
  return (
    <ColorSwatchPicker defaultValue={parseColor('#7c3aed')} size='xl' variant='circle'>
      <ColorSwatchPicker.Item color={parseColor('#7c3aed')}>
        <ColorSwatchPicker.Swatch />
        <ColorSwatchPicker.Indicator />
      </ColorSwatchPicker.Item>
      <ColorSwatchPicker.Item color={parseColor('#db2777')}>
        <ColorSwatchPicker.Swatch />
        <ColorSwatchPicker.Indicator />
      </ColorSwatchPicker.Item>
    </ColorSwatchPicker>
  );
}
```

### Кастомный indicator

```tsx
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';

export default function Example() {
  return (
    <ColorSwatchPicker defaultValue={parseColor('#0f172a')} aria-label='Тема'>
      <ColorSwatchPicker.Item color={parseColor('#fafafa')}>
        <ColorSwatchPicker.Swatch />
        <ColorSwatchPicker.Indicator>
          {({ isSelected }) => (isSelected ? <span className='text-xs font-bold'>A</span> : null)}
        </ColorSwatchPicker.Indicator>
      </ColorSwatchPicker.Item>
    </ColorSwatchPicker>
  );
}
```

### Отключённый item

```tsx
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';

export default function Example() {
  return (
    <ColorSwatchPicker defaultValue={parseColor('#64748b')} aria-label='Палитра'>
      <ColorSwatchPicker.Item color={parseColor('#64748b')}>
        <ColorSwatchPicker.Swatch />
        <ColorSwatchPicker.Indicator />
      </ColorSwatchPicker.Item>
      <ColorSwatchPicker.Item color={parseColor('#94a3b8')} isDisabled>
        <ColorSwatchPicker.Swatch />
        <ColorSwatchPicker.Indicator />
      </ColorSwatchPicker.Item>
    </ColorSwatchPicker>
  );
}
```

## Styling with props vs classes, data-*, CSS variables, className

### Пропы корня

| Prop | Default | Значения |
| --- | --- | --- |
| `layout` | `grid` | `grid` \| `stack` |
| `size` | `md` | `xs` … `xl` |
| `variant` | `circle` | `circle` \| `square` |
| `value` / `onChange` | — | RAC `Color` |

Размеры и форма задаются на **picker**, не `className='size-8'` на item.

### data-*

| Атрибут | Где | Кто |
| --- | --- | --- |
| `data-layout`, `data-size`, `data-variant` | корень | kit |
| `data-selected`, `data-focus-visible`, `data-disabled` | Item | RAC |
| `data-light-color='true'` | Indicator | kit (luminance > 0.5) |

### CSS-переменные

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--color-swatch-current` | **kit** на `ColorSwatchPicker.Item` inline style | Цвет обводки выбранного item (`border-color`) |

Indicator цвет иконки: `color: var(--color-white)` или `var(--color-black)` при `data-light-color`.

Токены: `--spacing`, `--radius-md` … `--radius-3xl`, `--color-black`.

### className

- Корень `mosuk-color-swatch-picker`.
- Item/Swatch/Indicator — доп. классы; не переопределяйте border selected через arbitrary CSS vars на родителе.

## API

### ColorSwatchPicker

| Prop | Тип | Default |
| --- | --- | --- |
| `layout` | `'grid' \| 'stack'` | `grid` |
| `size` | xs…xl | `md` |
| `variant` | circle \| square | `circle` |
| `value` / `defaultValue` | `Color` | — |
| `onChange` | fn | — |
| `className` | string | — |
| `children` | Items | — |

### ColorSwatchPicker.Item

| Prop | Тип |
| --- | --- |
| `color` | `Color` (required) |
| `isDisabled` | boolean (RAC) |
| `className` | string |

### ColorSwatchPicker.Swatch

| Prop | Тип |
| --- | --- |
| `className` | string |
| RAC ColorSwatch props | через item context |

### ColorSwatchPicker.Indicator

| Prop | Тип |
| --- | --- |
| `children` | `ReactNode \| (ColorSwatchPickerItemRenderProps) => ReactNode` |
| `className` | string |

## Accessibility

- `aria-label` на корне picker (имя группы).
- Item — radio-подобное поведение RAC; keyboard между swatch.
- Indicator с `aria-hidden`; состояние выбора на item.
- Контраст галочки: kit переключает светлый/тёмный icon color.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--color-swatch-current' as string]: '#3b82f6' }}>
  <ColorSwatchPicker value={color} onChange={setColor}>
    …
  </ColorSwatchPicker>
</div>
```

### Good

```tsx
<ColorSwatchPicker.Item color={parseColor('#3b82f6')}>
  <ColorSwatchPicker.Swatch />
</ColorSwatchPicker.Item>
```

### Bad

```tsx
{colors.map((c) => (
  <button key={c} style={{ background: c }} onClick={() => setColor(c)} />
))}
```

### Good

```tsx
<ColorSwatchPicker value={color} onChange={setColor}>
  {colors.map((hex, index) => (
    <ColorSwatchPicker.Item key={index} color={parseColor(hex)}>
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
  ))}
</ColorSwatchPicker>
```