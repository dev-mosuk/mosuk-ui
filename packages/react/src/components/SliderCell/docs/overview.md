# SliderCell

Импорт: `@mosuk/ui/components/SliderCell`

Legacy (deprecated): `@mosuk/ui/components/slider-cell`.

```tsx
import { CellSlider } from '@mosuk/ui/components/SliderCell';
```

Публичное имя экспорта из `index.ts` — **`CellSlider`** (папка фичи `SliderCell`).

## Когда использовать

- Одна настройка в виде поля: подпись слева, значение справа, слайдер внутри «ячейки».
- Панели свойств, мобильные настройки, группы однотипных ползунков.

Для голого слайдера без оболочки поля — `Slider`. Не путайте с `Slider` при импорте: здесь `CellSlider.*`.

## Anatomy

```tsx
import { CellSlider } from '@mosuk/ui/components/SliderCell';

<CellSlider>
  <CellSlider.Label />
  <CellSlider.Value />
  <CellSlider.Track>
    <CellSlider.Indicator />
    <CellSlider.Thumb />
  </CellSlider.Track>
</CellSlider>
```

- `CellSlider` — корень (`CellSlider.ENUMS.Variant`).
- `CellSlider.Label`, `CellSlider.Value`, `CellSlider.Track`, `CellSlider.Indicator`, `CellSlider.Thumb`.

## Usage

```tsx
<CellSlider defaultValue={55} variant='secondary' size={9} className='w-72'>
  <CellSlider.Label>Яркость</CellSlider.Label>
  <CellSlider.Value />
  <CellSlider.Track>
    <CellSlider.Indicator />
    <CellSlider.Thumb />
  </CellSlider.Track>
</CellSlider>
```

`value` / `defaultValue` / `onValueChange` — как у Base UI `Slider.Root`.

## Examples

### Основной сценарий

```tsx
'use client';

import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

export default function Example() {
  return (
    <CellSlider defaultValue={55} className={classNames('w-72')}>
      <CellSlider.Label>Яркость</CellSlider.Label>
      <CellSlider.Value />
      <CellSlider.Track>
        <CellSlider.Indicator />
        <CellSlider.Thumb />
      </CellSlider.Track>
    </CellSlider>
  );
}
```

### Контролируемый

```tsx
'use client';

import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';
import { useState } from 'react';

export default function Example() {
  const [level, setLevel] = useState(30);

  return (
    <CellSlider
      min={0}
      max={100}
      value={level}
      onValueChange={(v) => setLevel(v[0] ?? 0)}
      className={classNames('w-80')}
    >
      <CellSlider.Label>Уровень</CellSlider.Label>
      <CellSlider.Value />
      <CellSlider.Track>
        <CellSlider.Indicator />
        <CellSlider.Thumb />
      </CellSlider.Track>
    </CellSlider>
  );
}
```

### Variant outline + disabled

```tsx
'use client';

import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

export default function Example() {
  return (
    <CellSlider variant='outline' isDisabled defaultValue={40} className={classNames('w-72')}>
      <CellSlider.Label>Контраст</CellSlider.Label>
      <CellSlider.Value />
      <CellSlider.Track>
        <CellSlider.Indicator />
        <CellSlider.Thumb />
      </CellSlider.Track>
    </CellSlider>
  );
}
```

### Группа полей

```tsx
'use client';

import classNames from 'classnames';
import { CellSlider } from '@mosuk/ui/components/SliderCell';

export default function Example() {
  return (
    <div className={classNames('flex flex-col gap-3', 'w-72')}>
      <CellSlider defaultValue={20}>
        <CellSlider.Label>R</CellSlider.Label>
        <CellSlider.Value />
        <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
      </CellSlider>
      <CellSlider defaultValue={80}>
        <CellSlider.Label>G</CellSlider.Label>
        <CellSlider.Value />
        <CellSlider.Track>
          <CellSlider.Indicator />
          <CellSlider.Thumb />
        </CellSlider.Track>
      </CellSlider>
    </div>
  );
}
```

## Styling

### Props вместо самодельных классов

| Prop | Назначение |
| --- | --- |
| `size` | Высота ячейки (default 9) |
| `variant` | `primary` \| `secondary` \| `outline` |
| `isDisabled` | Блокировка |

Утилиты: `cell-slider-size-*` (в `utilities.css` как `--cell-slider-size`), `cell-slider-variant-*`.

### data-*

| Атрибут | Когда |
| --- | --- |
| `data-variant` | `variant` |
| `data-size` | `size` |
| `data-disabled` | `isDisabled` |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--cell-slider-size-prop` | Prop `size` |
| `--cell-slider-size` | Утилита размера |
| `--cell-slider-variant` | Утилита variant |
| `--cell-slider-bg` | Модуль / variant |
| `--cell-slider-fill` | Модуль (заливка трека) |
| `--cell-slider-border` | Модуль / outline hover |
| `--cell-slider-border-hover` | Модуль |
| `--cell-slider-border-focus` | Модуль |
| `--cell-slider-outline` | Модуль |
| `--cell-slider-shadow` | Модуль |
| `--cell-slider-label` | Модуль (цвет Label) |
| `--cell-slider-value` | Модуль |
| `--cell-slider-separator` | Модуль (разделитель у thumb) |

### className layout only

`w-*` на корне; не перекрашивайте `--cell-slider-bg` с wrapper.

## API

### CellSlider

| Prop | Тип |
| --- | --- |
| `size` | `number \| undefined` |
| `variant` | `'primary' \| 'secondary' \| 'outline'` |
| `isDisabled` | `boolean \| undefined` |
| `value` | `number \| readonly number[]` |
| `defaultValue` | `number \| readonly number[]` |
| `onValueChange` | Base UI Slider |
| `min`, `max`, `step` | `number` |
| `className` | `string \| undefined` |
| `style` | `CSSProperties \| undefined` |
| `children` | `ReactNode` |

Плюс `Slider.Root.Props` кроме `disabled`, `orientation`, `style`, `size`.

### CellSlider.Label / Value / Track / Indicator / Thumb

Типы: `Slider.Label.Props`, `Slider.Value.Props`, `Slider.Track.Props`, `Slider.Indicator.Props`, `Slider.Thumb.Props` (`@base-ui/react/slider`).

## Accessibility

- Label связан визуально; при необходимости продублируйте `aria-label` на корне Slider.
- Disabled блокирует thumb.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--cell-slider-fill' as string]: '#333' }}>
  <CellSlider className='bg-zinc-900'>
    <CellSlider.Label className='text-white'>x</CellSlider.Label>
  </CellSlider>
</div>
```

### Good

```tsx
<CellSlider variant='primary' size={9} className='w-full max-w-sm'>
  <CellSlider.Label>Громкость</CellSlider.Label>
  <CellSlider.Value />
  <CellSlider.Track>
    <CellSlider.Indicator />
    <CellSlider.Thumb />
  </CellSlider.Track>
</CellSlider>
```

Импортируйте `CellSlider`, не несуществующий `SliderCell`. Без parent overrides `--cell-slider-*`.