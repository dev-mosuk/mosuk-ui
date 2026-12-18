# Slider

Импорт: `@mosuk/ui/components/Slider`

Legacy (deprecated): `@mosuk/ui/components/slider`.

```tsx
import { Slider } from '@mosuk/ui/components/Slider';
```

## Когда использовать

- Выбор числа или диапазона на ограниченной шкале: громкость, процент, фильтр цены.
- Когда важна визуальная шкала и перетаскивание, а не точный ввод с клавиатуры (для точного числа добавьте `Slider.Value` или поле рядом).

Для компактного «поля» со слайдером внутри ячейки — `CellSlider` (`@mosuk/ui/components/SliderCell`). Для дискретного списка значений без шкалы — `Select` / `ListBox`.

## Anatomy

Из `index.ts`:

```tsx
import { Slider } from '@mosuk/ui/components/Slider';

<Slider>
  <Slider.Value />
  <Slider.Track>
    <Slider.Indicator />
    <Slider.Thumb />
    <Slider.Steps />
  </Slider.Track>
</Slider>
```

- `Slider` — корень (`Slider.ENUMS.Variant`).
- `Slider.Value` — отображение значения(й).
- `Slider.Track` — дорожка.
- `Slider.Indicator` — заполненная часть.
- `Slider.Thumb` — ручка(и).
- `Slider.Steps` — деления (опционально).

## Usage

```tsx
<Slider
  min={0}
  max={100}
  step={5}
  defaultValue={40}
  variant='outline'
  size={5}
  className='w-64'
>
  <Slider.Value />
  <Slider.Track>
    <Slider.Indicator />
    <Slider.Thumb />
  </Slider.Track>
</Slider>
```

Значение: `value` / `defaultValue` (`number` или `number[]` для range), `onValueChange`.

## Examples

### Базовый горизонтальный

```tsx
'use client';

import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';

export default function Example() {
  return (
    <Slider defaultValue={40} className={classNames('w-64')} variant='primary'>
      <Slider.Value />
      <Slider.Track>
        <Slider.Indicator />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
  );
}
```

### Диапазон (два thumb)

```tsx
'use client';

import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';

export default function Example() {
  return (
    <Slider
      min={0}
      max={1000}
      step={10}
      defaultValue={[200, 800]}
      className={classNames('w-72')}
    >
      <Slider.Value />
      <Slider.Track>
        <Slider.Indicator />
        <Slider.Thumb />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
  );
}
```

### Вертикальный outline с steps

```tsx
'use client';

import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';

export default function Example() {
  return (
    <Slider
      orientation='vertical'
      variant='outline'
      size={5}
      defaultValue={60}
      className={classNames('h-48')}
    >
      <Slider.Track>
        <Slider.Indicator />
        <Slider.Steps />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
  );
}
```

### Disabled

```tsx
'use client';

import classNames from 'classnames';
import { Slider } from '@mosuk/ui/components/Slider';

export default function Example() {
  return (
    <Slider isDisabled defaultValue={30} className={classNames('w-64')}>
      <Slider.Track>
        <Slider.Indicator />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
  );
}
```

## Styling

### Props вместо самодельных классов

| Задача | Prop |
| --- | --- |
| Размер ручки/трека | `size` (default 5) |
| Поверхность трека | `variant` |
| Ориентация | `orientation` (`horizontal` \| `vertical`) |
| Выравнивание thumb | `thumbAlignment` |
| Шкала | `min`, `max`, `step` |
| Блокировка | `isDisabled` |

Утилиты: `slider-size-*`, `slider-variant-*`, `slider-orientation-*`.

### data-*

| Атрибут | Когда |
| --- | --- |
| `data-variant` | `variant` |
| `data-size` | Передан `size` |
| `data-disabled` | `isDisabled` |

Состояния thumb/track — атрибуты Base UI Slider (`data-dragging`, …).

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--slider-size-prop` | Prop `size` |
| `--slider-size` | Утилита `slider-size-*` |
| `--slider-variant` | Утилита `slider-variant-*` |
| `--slider-orientation` | Утилита `slider-orientation-*` |
| `--slider-track` | Модуль / `data-variant` |
| `--slider-outline` | Модуль |
| `--slider-shadow` | Модуль (outline — inset ring) |
| `--slider-color` | Модуль (`Slider.Value`) |

Заполнение и thumb используют `--color-primary-500` / `--color-white` внутри модуля — не переопределяйте с родителя.

### className layout only

На `Slider` — `w-*`, `h-*` (vertical). На части — без перекраски трека.

## API

### Slider

| Prop | Тип |
| --- | --- |
| `size` | `number \| undefined` |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline'` |
| `orientation` | `'horizontal' \| 'vertical'` |
| `thumbAlignment` | `'edge' \| 'center'` (Base UI) |
| `min` | `number` (default 0) |
| `max` | `number` (default 100) |
| `step` | `number` (default 1) |
| `isDisabled` | `boolean \| undefined` |
| `value` | `number \| readonly number[] \| undefined` |
| `defaultValue` | `number \| readonly number[] \| undefined` |
| `onValueChange` | Base UI `Slider.Root` callback |
| `className` | `string \| undefined` |
| `style` | `CSSProperties \| undefined` |
| `children` | `ReactNode` |

Плюс props `Slider.Root` из `@base-ui/react/slider`, кроме заменённых (`disabled` → `isDisabled`, …).

### Slider.Value

`Slider.Value.Props` из `@base-ui/react/slider`.

### Slider.Track / Slider.Indicator / Slider.Thumb

Соответствующие `Slider.*.Props` Base UI.

### Slider.Steps

| Prop | Тип |
| --- | --- |
| Наследует | `HTMLAttributes<HTMLDivElement>` |

## Accessibility

- Ручки фокусируемы; используйте клавиатуру Base UI (стрелки по `step`).
- Подписывайте ползунок через видимый `Slider.Value` или `aria-label` на корне (props Root).
- `isDisabled` отключает взаимодействие.

## Anti-patterns

### Bad

```tsx
<div className='[--slider-track:theme(colors.neutral.300)]'>
  <Slider className='[&_[data-slot]]:bg-neutral-400'>
    <Slider.Track>
      <Slider.Thumb />
    </Slider.Track>
  </Slider>
</div>
```

### Good

```tsx
<Slider variant='outline' size={5} defaultValue={50} className='w-full max-w-md'>
  <Slider.Value />
  <Slider.Track>
    <Slider.Indicator />
    <Slider.Thumb />
  </Slider.Track>
</Slider>
```

Без parent `--slider-*`. Без выдуманных props `color` / `tone`. Соблюдайте состав слотов из Anatomy.