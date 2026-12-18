# ColorField

Import: `@mosuk/ui/components/ColorField`

Legacy (deprecated): `@mosuk/ui/components/color-field` — тот же API, предпочитайте PascalCase.

```tsx
import { ColorField } from '@mosuk/ui/components/ColorField';
```

## Когда использовать

- Текстовый ввод цвета (hex, hsla и др.) с парсингом RAC, синхронизация с `Color` в состоянии формы.
- Строка ввода с превью слева (`ColorField.Prefix` + `ColorSwatch`) или суффиксом единиц.
- Поле в настройках темы, брендинга, CSS-редакторе, когда нужен именно input, а не только picker.

Для выбора из фиксированной палитры — `ColorSwatchPicker`. Для полноценного picker с панелью — `ColorPicker` + `ColorArea` / `ColorSlider`.

## Anatomy

```tsx
import { ColorField } from '@mosuk/ui/components/ColorField';

<ColorField value={color} onChange={setColor} aria-label='Цвет'>
  <ColorField.Group variant='secondary' isFullWidth>
    <ColorField.Prefix>{/* ColorSwatch */}</ColorField.Prefix>
    <ColorField.Input />
    <ColorField.Suffix>#</ColorField.Suffix>
  </ColorField.Group>
</ColorField>
```

| Часть | Роль |
| --- | --- |
| `ColorField` | RAC root: value, validation, disabled |
| `ColorField.Group` | Визуальная обводка, focus-within |
| `ColorField.Input` | Текстовое поле значения |
| `ColorField.Prefix` / `Suffix` | Слоты с `data-slot` для отступов input |

Enum: `ColorField.ENUMS.GroupVariant` → `primary` \| `secondary`.

## Usage

```tsx
'use client';

import { ColorField } from '@mosuk/ui/components/ColorField';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { useState } from 'react';
import type { Color } from 'react-stately/Color';

export default function Example() {
  const [color, setColor] = useState<Color | null>(parseColor('#2563eb'));

  return (
    <ColorField value={color} onChange={setColor} isFullWidth aria-label='Цвет' className='w-72'>
      <ColorField.Group variant='secondary' isFullWidth>
        <ColorField.Prefix>
          {color ? <ColorSwatch color={color} size='sm' /> : null}
        </ColorField.Prefix>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  );
}
```

Label, description, error — из react-aria (`Label`, `Text`, `FieldError`) как siblings внутри `ColorField`, если нужны в форме.

## Examples

### Префикс со swatch

```tsx
'use client';

import { ColorField } from '@mosuk/ui/components/ColorField';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('#2563eb'));

  return (
    <ColorField value={color} onChange={setColor} aria-label='Hex'>
      <ColorField.Group>
        <ColorField.Prefix>
          <ColorSwatch color={color} size='sm' />
        </ColorField.Prefix>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  );
}
```

### Вариант `primary`

```tsx
import { ColorField } from '@mosuk/ui/components/ColorField';
import { parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorField defaultValue={parseColor('#0f172a')} aria-label='Фон'>
      <ColorField.Group variant='primary' isFullWidth>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  );
}
```

### Суффикс и ширина

```tsx
import { ColorField } from '@mosuk/ui/components/ColorField';
import { parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorField defaultValue={parseColor('hsl(220, 20%, 96%)')} isFullWidth>
      <ColorField.Group variant='secondary' isFullWidth>
        <ColorField.Input />
        <ColorField.Suffix>HSL</ColorField.Suffix>
      </ColorField.Group>
    </ColorField>
  );
}
```

### Отключено и обязательное

```tsx
import { ColorField } from '@mosuk/ui/components/ColorField';
import { parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  return (
    <ColorField defaultValue={parseColor('#94a3b8')} isDisabled isRequired aria-label='Акцент'>
      <ColorField.Group>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  );
}
```

## Styling with props vs classes, data-*, CSS variables, className

### Пропы вместо утилит

| Задача | Проп | Где |
| --- | --- | --- |
| Ширина поля | `isFullWidth` | `ColorField`, опционально `ColorField.Group` |
| Фон группы | `variant` | `ColorField.Group`: `secondary` (default) \| `primary` |
| Invalid | RAC `isInvalid` / validation | на `ColorField` → `data-invalid` на group |

Не красьте group через `bg-zinc-*` на корне, если достаточно `variant`.

### data-*

| Атрибут | Элемент | Кто |
| --- | --- | --- |
| `data-full-width='true'` | `ColorField`, `Group` | kit |
| `data-variant` | `Group` | kit из `variant` |
| `data-invalid` | `Group` | RAC |
| `data-focus-within` | `Group` | RAC |
| `data-disabled` / `aria-disabled` | `Group` | RAC |
| `data-slot='color-field-group-prefix'` | Prefix | kit |
| `data-slot='color-field-group-suffix'` | Suffix | kit |

### CSS-переменные

Компонент **не** выставляет собственные `--color-field-*` в runtime. Стили группы и input используют токены темы:

`--spacing`, `--text-sm`, `--leading-normal`, `--leading-none`, `--radius-xl`, `--color-black`, `--color-white`, `--color-zinc-50` … `--color-zinc-900`, `--color-zinc-200` … `--color-zinc-800`, `--color-zinc-400` … `--color-zinc-600`, `--color-red-500`.

Переопределение popover picker — не относится к ColorField.

### className

- `ColorField`: layout (`w-72`, `max-w-full`); `className` последний.
- `Group` / `Input` / `Prefix` / `Suffix`: только доп. классы; не ломайте `flex` группы.

## API

### ColorField

| Prop | Тип | Default |
| --- | --- | --- |
| `isFullWidth` | `boolean` | `false` |
| `value` / `defaultValue` | `Color` | — |
| `onChange` | `(value: Color) => void` | — |
| `isDisabled` | `boolean` | `false` |
| `isRequired` | `boolean` | — |
| `className` | `string` | — |
| `children` | `ReactNode` | Group + RAC labels |

### ColorField.Group

| Prop | Тип | Default |
| --- | --- | --- |
| `variant` | `'primary' \| 'secondary'` | `secondary` |
| `isFullWidth` | `boolean` | — |
| `className` | `string` | — |

### ColorField.Input

| Prop | Тип |
| --- | --- |
| `className` | `string` |
| RAC Input props | placeholder и т.д. |

### ColorField.Prefix / ColorField.Suffix

| Prop | Тип |
| --- | --- |
| `children` | `ReactNode` |
| `className` | `string` |
| HTML div attrs | кроме замены `data-slot` |

## Accessibility

- Обязательно `aria-label` или видимый `<Label>` для `ColorField`.
- Focus ring на группе через `data-focus-within` / `:focus-within` в CSS.
- При `isInvalid` описание ошибки — `FieldError` (RAC); kit скрывает description slot при invalid на корне.
- Prefix/suffix декоративны; swatch в prefix не заменяет имя поля.

## Anti-patterns

### Bad

```tsx
<ColorField value={color} onChange={setColor}>
  <div className='flex border' style={{ ['--color-zinc-200' as string]: '#333' }}>
    <input className='flex-1' value={color?.toString('hex')} />
  </div>
</ColorField>
```

### Good

```tsx
<ColorField value={color} onChange={setColor} aria-label='Цвет'>
  <ColorField.Group isFullWidth>
    <ColorField.Input />
  </ColorField.Group>
</ColorField>
```

### Bad

```tsx
<ColorField.Group className='bg-white border-zinc-300'>
```

### Good

```tsx
<ColorField.Group variant='primary'>
```