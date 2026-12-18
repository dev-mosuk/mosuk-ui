# ColorSlider

Import: `@mosuk/ui/components/ColorSlider`

Legacy (deprecated): `@mosuk/ui/components/color-slider` — тот же API, предпочитайте PascalCase.

```tsx
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
```

## Когда использовать

- Одномерная шкала одного канала: `hue`, `saturation`, `lightness`, `brightness`, `red`, `green`, `blue`, `alpha`.
- Панель внутри `ColorPicker` рядом с `ColorArea`.
- Отдельная регулировка прозрачности (`channel='alpha'`) для hsla/hsba.

Каждый слайдер задаёт один `channel`; для 2D-выбора используйте `ColorArea`.

## Anatomy

```tsx
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';

<ColorSlider channel='hue'>
  <ColorSlider.Output />
  <ColorSlider.Track>
    <ColorSlider.Thumb />
  </ColorSlider.Track>
</ColorSlider>
```

| Часть | Роль |
| --- | --- |
| `ColorSlider` | Корень RAC, context channel/state |
| `ColorSlider.Output` | Подпись значения канала (default render) |
| `ColorSlider.Track` | Градиент шкалы + прозрачность по краям |
| `ColorSlider.Thumb` | Ползунок |

Enum: `ColorSlider.ENUMS.Orientation` → `horizontal` \| `vertical`.

## Usage

Внутри picker (контекст цвета общий):

```tsx
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('hsl(220, 85%, 55%)')}>
      <ColorSlider channel='hue' className='w-56'>
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker>
  );
}
```

`colorSpace` уточняйте, когда `channel` допускает и `hsl`, и `hsb` (`saturation`, `hue`).

## Examples

### Hue + alpha

```tsx
'use client';

import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('hsla(200, 80%, 50%, 0.85)'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <div className='flex w-64 flex-col gap-3'>
        <ColorSlider channel='hue'>
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
        <ColorSlider channel='alpha'>
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </div>
    </ColorPicker>
  );
}
```

### С Output

```tsx
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('#7c3aed')}>
      <ColorSlider channel='lightness' colorSpace='hsl' className='w-64'>
        <ColorSlider.Output />
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker>
  );
}
```

### Вертикальный

```tsx
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('hsb(30, 90%, 90%)')}>
      <ColorSlider channel='brightness' orientation='vertical' className='h-48'>
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker>
  );
}
```

### RGB-канал

```tsx
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('rgb(34, 197, 94)')} colorSpace='rgb'>
      <ColorSlider channel='green' colorSpace='rgb' className='w-64'>
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </ColorPicker>
  );
}
```

## Styling with props vs classes, data-*, CSS variables, className

### Пропы

| Prop | Назначение |
| --- | --- |
| `channel` | Обязательный канал шкалы |
| `colorSpace` | `'hsl' \| 'hsb' \| 'rgb' \| ColorSpace`; выводится утилитой при omit |
| `orientation` | `horizontal` (default) \| `vertical` |
| `isDisabled` | блокировка |
| `className` | ширина `w-*` или высота `h-*` для vertical |

### data-*

| Атрибут | Где | Кто |
| --- | --- | --- |
| `data-orientation` | корень | RAC |
| `data-disabled` | корень, thumb | RAC |
| `data-focus-visible`, `data-dragging` | thumb | RAC |

### CSS-переменные

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--track-start-color` | **kit** на `ColorSlider.Track` | Крайний цвет шкалы (min канала) |
| `--track-end-color` | **kit** на `ColorSlider.Track` | Крайний цвет (max канала) |

Фон track дополнительно собирается в inline `style` Track из `defaultStyle.background` RAC + шахматка прозрачности (`--color-zinc-100`, `--color-zinc-200`).

Thumb: цвет заливки из RAC `defaultStyle.backgroundColor` (не отдельная CSS-переменная kit).

Токены layout: `--spacing`, `--radius-2xl`, `--radius-full`, `--text-sm`, `--color-black`, `--color-white`, `--color-zinc-500`, `--color-zinc-200`.

### className

- Корень `mosuk-color-slider`; задавайте `w-full` / `w-56` на корне.
- Не задавайте градиент track через родительский `style` с `--track-start-color` — переменные выставляет `ColorSlider.Track`.

## API

### ColorSlider

| Prop | Тип | Default |
| --- | --- | --- |
| `channel` | см. types | обязателен |
| `colorSpace` | union | из channel |
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal` |
| `isDisabled` | `boolean` | — |
| `className` | `string` | — |
| `children` | `ReactNode` | Track, Output |

### ColorSlider.Output

| Prop | Тип |
| --- | --- |
| `children` | `ReactNode \| fn` | default: `state.getThumbValueLabel(0)` |
| `className` | `string` |

### ColorSlider.Track / ColorSlider.Thumb

| Prop | Тип |
| --- | --- |
| `className` | `string` |
| `style` | RAC render props; Track мержит после `--track-*` |

## Accessibility

- Слайдер наследует роль и keyboard RAC (`ColorSlider`).
- Видимый focus на thumb (`data-focus-visible`).
- Добавьте `label` через RAC `Label` или имя у родительского picker.
- Output даёт текстовое значение канала — полезно для зрячих; для SR достаточно thumb + slider semantics.

## Anti-patterns

### Bad

```tsx
<ColorSlider channel='hue'>
  <motion.div className='h-5 rounded-full bg-gradient-to-r from-red-500 to-blue-500' />
</ColorSlider>
```

### Good

```tsx
<ColorSlider channel='hue'>
  <ColorSlider.Track>
    <ColorSlider.Thumb />
  </ColorSlider.Track>
</ColorSlider>
```

### Bad

```tsx
<div style={{ ['--track-end-color' as string]: '#fff' }}>
  <ColorSlider channel='alpha'>
    <ColorSlider.Track />
  </ColorSlider>
</div>
```

### Good

```tsx
<ColorSlider channel='alpha'>
  <ColorSlider.Track>
    <ColorSlider.Thumb />
  </ColorSlider.Track>
</ColorSlider>
```