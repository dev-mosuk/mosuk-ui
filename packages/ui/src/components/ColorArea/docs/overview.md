# ColorArea

Import: `@mosuk/ui/components/ColorArea`

Legacy (deprecated): `@mosuk/ui/components/color-area` — тот же API, предпочитайте PascalCase.

```tsx
import { ColorArea } from '@mosuk/ui/components/ColorArea';
```

## Когда использовать

- Двумерный выбор пары каналов (по умолчанию насыщенность и яркость) внутри `ColorPicker` или другого RAC-контекста цвета.
- Панель fine-tuning цвета рядом со слайдерами `ColorSlider` в поповере.
- Когда нужен drag + keyboard по плоскости цвета, а не отдельные шкалы по каждому каналу.

`ColorArea` не хранит собственное значение вне контекста: оборачивайте в `ColorPicker` (или эквивалент RAC) с `value` / `onChange`.

## Anatomy

```tsx
import { ColorArea } from '@mosuk/ui/components/ColorArea';

<ColorArea>
  <ColorArea.Thumb />
</ColorArea>
```

| Часть | Роль |
| --- | --- |
| `ColorArea` | Плоскость градиента, pointer/keyboard |
| `ColorArea.Thumb` | Указатель текущей позиции на плоскости |

## Usage

Минимальная сборка внутри picker:

```tsx
import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('hsl(220, 85%, 55%)')}>
      <ColorArea>
        <ColorArea.Thumb />
      </ColorArea>
    </ColorPicker>
  );
}
```

Каналы `xChannel`, `yChannel`, `colorSpace` — пропы RAC, когда нужна нестандартная плоскость.

## Examples

### В поповере с hue-слайдером

```tsx
'use client';

import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('#2563eb'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <ColorPicker.Trigger aria-label='Цвет'>…</ColorPicker.Trigger>
      <ColorPicker.Popover>
        <ColorArea className='h-32 w-56'>
          <ColorArea.Thumb />
        </ColorArea>
        <ColorSlider channel='hue' className='w-56'>
          <ColorSlider.Track>
            <ColorSlider.Thumb />
          </ColorSlider.Track>
        </ColorSlider>
      </ColorPicker.Popover>
    </ColorPicker>
  );
}
```

### Сетка точек (`isShowDots`)

```tsx
import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('hsb(30, 90%, 95%)')}>
      <ColorArea isShowDots className='h-40 w-64'>
        <ColorArea.Thumb />
      </ColorArea>
    </ColorPicker>
  );
}
```

### Отключённое состояние

```tsx
import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorPicker defaultValue={parseColor('#64748b')} isDisabled>
      <ColorArea isDisabled className='h-32 w-56'>
        <ColorArea.Thumb />
      </ColorArea>
    </ColorPicker>
  );
}
```

## Styling with props vs classes, data-*, CSS variables, className

### Пропы

| Prop | Назначение |
| --- | --- |
| `isShowDots` | Декоративная точечная сетка (`default: false`) |
| `isDisabled` | RAC: блокировка взаимодействия |
| `xChannel`, `yChannel`, `colorSpace` | Плоскость каналов (RAC) |
| `className` | Layout-классы; типично `h-*` / `w-*` для размера в поповере |

Размер по умолчанию в CSS: `max-width: calc(var(--spacing) * 56)`, `aspect-ratio: 1/1`. Переопределяйте ширину/высоту через `className`, не фиксированный `style` width.

### data-*

| Атрибут | Кто | Когда |
| --- | --- | --- |
| `data-show-dots='true'` | kit | `isShowDots` |
| `data-disabled` | RAC | `isDisabled` |
| `data-focus-visible`, `data-dragging` | RAC | на `ColorArea.Thumb` |

### CSS-переменные

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--color-area-background` | **kit** на корне `ColorArea` из `renderProps.defaultStyle.background` | Фон градиента плоскости |
| `--color-area-thumb-color` | **kit** на `ColorArea.Thumb` из `renderProps.defaultStyle.backgroundColor` | Заливка указателя |

Токены темы в модуле (не подменяйте с родителя для имитации градиента): `--spacing`, `--radius-2xl`, `--radius-xl`, `--color-black`, `--color-white`.

### className

- Корень: класс `mosuk-color-area`, группа `group/color-area`.
- `ColorArea.Thumb`: только `className` + модуль; не задавайте позицию thumb вручную.

## API

### ColorArea

| Prop | Тип | По умолчанию |
| --- | --- | --- |
| `isShowDots` | `boolean` | `false` |
| `isDisabled` | `boolean` | `false` |
| `xChannel`, `yChannel` | `ColorChannel` | RAC default |
| `colorSpace` | `'rgb' \| 'hsl' \| 'hsb'` | RAC default |
| `className` | `string` | — |
| `children` | `ReactNode` | обычно `ColorArea.Thumb` |

### ColorArea.Thumb

| Prop | Тип |
| --- | --- |
| `className` | `string` |
| RAC thumb props | см. react-aria `ColorThumb` |

## Accessibility

- Обеспечьте доступное имя у общего контрола (`ColorPicker.Trigger` или `aria-label` на picker).
- Thumb получает keyboard и focus ring из kit (`data-focus-visible` → outline).
- При `isDisabled` на picker/area взаимодействие отключено; не дублируйте `pointer-events: none` снаружи.

## Anti-patterns

### Bad

```tsx
<ColorPicker value={color} onChange={setColor}>
  <div style={{ ['--color-area-background' as string]: 'linear-gradient(...)' }}>
    <ColorArea />
  </div>
</ColorPicker>
```

### Good

```tsx
<ColorPicker value={color} onChange={setColor}>
  <ColorArea>
    <ColorArea.Thumb />
  </ColorArea>
</ColorPicker>
```

### Bad

```tsx
<ColorArea>
  <motion.div className='absolute …' />
</ColorArea>
```

### Good

```tsx
<ColorArea>
  <ColorArea.Thumb />
</ColorArea>
```