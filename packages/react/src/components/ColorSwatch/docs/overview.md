# ColorSwatch

Import: `@mosuk/ui/components/ColorSwatch`

Legacy (deprecated): `@mosuk/ui/components/color-swatch` — тот же API, предпочитайте PascalCase.

```tsx
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
```

## Когда использовать

- Показать текущий выбранный цвет рядом с полем, в триггере `ColorPicker` или в префиксе `ColorField`.
- Статический превью цвета, когда интерактивный выбор не нужен (без роли кнопки сам по себе).
- Визуальная подсказка к hex/hsla в форме, если swatch только отображает `color` из состояния формы.

Не подменяйте `ColorSwatchPicker.Item` отдельным `ColorSwatch` в палитре — для выбора из набора используйте `ColorSwatchPicker` и его слоты.

## Anatomy

```tsx
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { parseColor } from '@mosuk/ui/components/ColorPicker';

<ColorSwatch color={parseColor('#3b82f6')} size='md' shape='circle' />
```

Публичные части: только корневой `ColorSwatch`. Enum-константы: `ColorSwatch.ENUMS.Size`, `ColorSwatch.ENUMS.Shape`.

## Usage

Значение цвета передаётся пропом `color` типа `Color` из `react-stately` (удобно создавать через `parseColor` из `@mosuk/ui/components/ColorPicker`).

```tsx
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Preview({ hex }: { hex: string }) {
  return <ColorSwatch color={parseColor(hex)} aria-label={`Цвет ${hex}`} />;
}
```

Размер и форма — пропы `size` и `shape`, не произвольные `width`/`height` на корне, если цель — согласованность с kit.

## Examples

### Триггер с подписью

```tsx
'use client';

import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { useState } from 'react';

export default function Example() {
  const [color, setColor] = useState(parseColor('#7c3aed'));

  return (
    <ColorPicker value={color} onChange={setColor}>
      <ColorPicker.Trigger aria-label='Выбор цвета'>
        <ColorSwatch color={color} size='lg' />
        <span>{color.toString('hex')}</span>
      </ColorPicker.Trigger>
    </ColorPicker>
  );
}
```

### Размеры

```tsx
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { parseColor } from '@mosuk/ui/components/ColorPicker';

const c = parseColor('#6366f1');

export default function Example() {
  return (
  <div className='flex items-end gap-2'>
    <ColorSwatch color={c} size='xs' />
    <ColorSwatch color={c} size='sm' />
    <ColorSwatch color={c} size='md' />
    <ColorSwatch color={c} size='lg' />
    <ColorSwatch color={c} size='xl' />
  </div>
  );
}
```

### Квадрат и прозрачность

```tsx
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { parseColor } from '@mosuk/ui/components/ColorPicker';

export default function Example() {
  const color = parseColor('hsla(200, 80%, 50%, 0.45)');

  return <ColorSwatch color={color} shape='square' size='lg' aria-label='Полупрозрачный цвет' />;
}
```

## Styling with props vs classes, data-*, CSS variables, className

### Пропы вместо утилит

| Задача | Проп | Значения по умолчанию |
| --- | --- | --- |
| Размер | `size` | `md` (`xs` \| `sm` \| `md` \| `lg` \| `xl`) |
| Форма | `shape` | `circle` (`circle` \| `square`) |
| Цвет | `color` | обязателен (RAC `Color`) |

`className` добавляется **последним** к `mosuk-color-swatch` и модулю `styles.colorSwatch` — для отступов в layout, не для подмены `size`/`shape`.

### data-* (кто выставляет)

| Атрибут | Где | Кто |
| --- | --- | --- |
| `data-size` | корень | kit из пропа `size` |
| `data-shape` | корень | kit из пропа `shape` |

Состояния фокуса/нажатия наследуются от react-aria `ColorSwatch`, если swatch интерактивен в составе триггера.

### CSS-переменные

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--color-swatch-current` | **kit** в `style` корня из `renderProps.color.toString('css')` | Заливка поверх шахматного фона прозрачности |

В модуле также используются **токены темы** (не задавайте их на родителе ради swatch): `--spacing`, `--radius-md`, `--radius-lg`, `--radius-xl`, `--radius-2xl`, `--radius-3xl`, `--color-zinc-100`, `--color-zinc-200`, `--color-black`.

### className

- Разрешено: `className` на корне для внешних отступов, `ring` в обводке формы.
- Не задавайте inline `style={{ ['--color-swatch-current']: … }}` — цвет привязан к пропу `color` и RAC.

## API

### ColorSwatch

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `color` | `Color` | — | Отображаемый цвет |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `md` | Размер |
| `shape` | `'circle' \| 'square'` | `circle` | Форма |
| `className` | `string` | — | Доп. классы (последние) |
| `style` | RAC render style | — | Пользовательский style **после** `--color-swatch-current` |

Плюс DOM/RAC-пропы react-aria `ColorSwatch` (`aria-label`, и т.д.).

## Accessibility

- Если swatch единственный видимый элемент контрола (триггер без текста), задайте `aria-label` на `ColorPicker.Trigger` или связанный label у поля.
- Декоративный swatch рядом с текстом hex может быть с `aria-hidden` на swatch, если hex читается скринридером.
- Контраст обводки обеспечивается kit (inset shadow); не убирайте фон прозрачности, подменяя только `--color-swatch-current` снаружи.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--color-swatch-current' as string]: userHex }}>
  <ColorSwatch color={parseColor('#000')} />
</div>
```

### Good

```tsx
<ColorSwatch color={parseColor(userHex)} size='sm' />
```

### Bad

```tsx
<ColorSwatch color={c} className='size-4 rounded-full' />
```

### Good

```tsx
<ColorSwatch color={c} size='xs' shape='circle' />
```