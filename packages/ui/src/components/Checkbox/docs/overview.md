# Checkbox

Импорт: `@mosuk/ui/components/Checkbox`

Legacy (deprecated): `@mosuk/ui/components/checkbox` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { Checkbox } from '@mosuk/ui/components/Checkbox';
```

## Когда использовать

- Независимое булево согласие: один пункт, несколько несвязанных флагов в форме.
- «Выбрать все» с промежуточным состоянием — `isIndeterminate`.
- Группа опций с множественным выбором — несколько `Checkbox` с общим `name` или отдельные контролируемые состояния.

Не используйте для мгновенного вкл/выкл настройки без подтверждения формы — для этого `Switch`. Не оборачивайте подпись в `Typography` внутри корня: подпись снаружи (`label` + `htmlFor` / текст рядом).

## Anatomy

Публичный API из `index.ts`:

```tsx
import { Checkbox } from '@mosuk/ui/components/Checkbox';

<Checkbox>
  <Checkbox.Indicator>{/* иконка, например Lucide Check */}</Checkbox.Indicator>
</Checkbox>
```

- `Checkbox` — корень (`Checkbox.ENUMS.Variant`, `Checkbox.ENUMS.Animation`).
- `Checkbox.Indicator` — слот галочки / черты indeterminate.

## Usage

Размер и вид — props `size`, `variant`, `animation`. Состояние — `isSelected` + `onChange` или `defaultSelected`. Флаги формы — `isDisabled`, `isReadOnly`, `isRequired`, `isInvalid`.

```tsx
<Checkbox
  variant='outline'
  size={5}
  isSelected={accepted}
  onChange={setAccepted}
  isRequired
>
  <Checkbox.Indicator>
    <Check strokeWidth={3} />
  </Checkbox.Indicator>
</Checkbox>
```

## Examples

### С подписью через label

```tsx
'use client';

import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { useState } from 'react';

export default function Example() {
  const [accepted, setAccepted] = useState(false);

  return (
    <label
      htmlFor='terms'
      className={classNames('flex items-center gap-2', 'cursor-pointer', 'select-none')}
    >
      <Checkbox
        id='terms'
        variant='outline'
        isSelected={accepted}
        onChange={setAccepted}
        isRequired
      >
        <Checkbox.Indicator>
          <Check strokeWidth={3} />
        </Checkbox.Indicator>
      </Checkbox>
      <span className={classNames('text-sm', 'font-light')}>Согласен с условиями</span>
    </label>
  );
}
```

### Indeterminate (частичный выбор)

```tsx
'use client';

import { Check, Minus } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';
import { useMemo, useState } from 'react';

export default function Example() {
  const [childA, setChildA] = useState(true);
  const [childB, setChildB] = useState(false);
  const allSelected = childA && childB;
  const isIndeterminate = !allSelected && (childA || childB);

  const toggleAll = (next: boolean) => {
    setChildA(next);
    setChildB(next);
  };

  return (
    <div className='flex flex-col gap-2'>
      <label className='flex items-center gap-2'>
        <Checkbox
          isSelected={allSelected}
          isIndeterminate={isIndeterminate}
          onChange={toggleAll}
        >
          <Checkbox.Indicator>
            {isIndeterminate ? <Minus strokeWidth={3} /> : <Check strokeWidth={3} />}
          </Checkbox.Indicator>
        </Checkbox>
        Выбрать все
      </label>
      <label className='flex items-center gap-2 pl-4'>
        <Checkbox isSelected={childA} onChange={setChildA}>
          <Checkbox.Indicator>
            <Check strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox>
        Пункт A
      </label>
      <label className='flex items-center gap-2 pl-4'>
        <Checkbox isSelected={childB} onChange={setChildB}>
          <Checkbox.Indicator>
            <Check strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox>
        Пункт B
      </label>
    </div>
  );
}
```

### Анимация scale и invalid

```tsx
'use client';

import { Check } from 'lucide-react';
import { Checkbox } from '@mosuk/ui/components/Checkbox';

export default function Example() {
  return (
    <Checkbox variant='primary' animation='scale' size={6} isInvalid>
      <Checkbox.Indicator>
        <Check strokeWidth={3} />
      </Checkbox.Indicator>
    </Checkbox>
  );
}
```

## Styling

### Props вместо самодельных классов

| Задача | Prop / ENUM |
| --- | --- |
| Размер | `size` (число spacing-единиц, по умолчанию 4) |
| Поверхность | `variant`: `primary` \| `secondary` \| `outline` |
| Появление индикатора | `animation`: `opacity` \| `scale` |
| Ошибка | `isInvalid` |

Утилиты темы: `checkbox-size-*`, `checkbox-variant-*`, `checkbox-animation-*` на корне (см. `styles/utilities.css`).

### data-*

| Атрибут | Когда |
| --- | --- |
| `data-variant` | Значение `variant` |
| `data-animation` | Значение `animation` |
| `data-size` | Если передан `size` |
| `data-invalid` | `isInvalid` |
| `data-checked`, `data-indeterminate`, `data-disabled` | Состояние Base UI |

### CSS variables

Токены фичи (не задавайте с родителя для перекраски — используйте `variant` / `isInvalid`):

| Переменная | Кто задаёт |
| --- | --- |
| `--checkbox-size-prop` | Компонент из prop `size` (inline style) |
| `--checkbox-size` | Утилита `checkbox-size-*` на элементе |
| `--checkbox-variant` | Утилита `checkbox-variant-*` (дублирует `data-variant`) |
| `--checkbox-animation` | Утилита `checkbox-animation-*` |
| `--checkbox-color` | Стили модуля / `data-variant` / `data-invalid` |
| `--checkbox-bg` | Стили модуля / `data-variant` / `data-checked` / `data-invalid` |
| `--checkbox-border` | Стили модуля / `data-variant` |
| `--checkbox-outline` | Стили модуля |
| `--checkbox-shadow` | Стили модуля |
| `--checkbox-shadow-hover` | Стили модуля (variant outline hover border) |

Глобальные `--color-*`, `--spacing`, `--radius-sm` — design tokens темы, не переопределяйте на wrapper ради одного чекбокса.

### className layout only

На `Checkbox` и `Checkbox.Indicator` — только вёрстка: `className='shrink-0'`, отступы в `label`. Без `bg-*`, `border-*`, `text-*` для имитации `variant`.

## API

### Checkbox

| Prop | Тип |
| --- | --- |
| `size` | `number \| undefined` (default 4) |
| `variant` | `'primary' \| 'secondary' \| 'outline'` |
| `animation` | `'opacity' \| 'scale'` |
| `defaultSelected` | `boolean \| undefined` |
| `isSelected` | `boolean \| undefined` |
| `isIndeterminate` | `boolean \| undefined` |
| `isDisabled` | `boolean \| undefined` |
| `isReadOnly` | `boolean \| undefined` |
| `isRequired` | `boolean \| undefined` |
| `isInvalid` | `boolean \| undefined` |
| `onChange` | `(isSelected: boolean) => void` |
| `id` | `string \| undefined` |
| `name` | `string \| undefined` (default = `id`) |
| `className` | `string \| undefined` |
| `style` | `CSSProperties \| undefined` |
| `children` | `ReactNode` |
| `ref` | `Ref<HTMLButtonElement> \| undefined` |

Плюс прочие props корня `@base-ui/react` `Checkbox.Root`, кроме заменённых (`checked` → `isSelected`, `disabled` → `isDisabled`, …).

### Checkbox.Indicator

| Prop | Тип |
| --- | --- |
| `keepMounted` | `boolean` (default `true`) |
| `className` | `string \| undefined` |
| `children` | `ReactNode` |
| `id` | `string \| undefined` |
| `ref` | `Ref<HTMLSpanElement> \| undefined` |

Плюс props `Checkbox.Indicator` из `@base-ui/react`.

## Accessibility

- Корень — кнопка с ролью checkbox; связывайте с подписью через `id` + `label htmlFor`.
- `isInvalid` выставляет `aria-invalid` и `data-invalid`.
- `isDisabled` / `isReadOnly` / `isRequired` мапятся на соответствующие атрибуты Base UI.
- Для indeterminate объявляйте состояние prop `isIndeterminate` (не только иконку Minus).

## Anti-patterns

### Bad

```tsx
<div className='[--checkbox-bg:theme(colors.emerald.500)]'>
  <Checkbox className='bg-emerald-500 border-emerald-600'>
    <Checkbox.Indicator>
      <Typography type='p4'>OK</Typography>
    </Checkbox.Indicator>
  </Checkbox>
</div>
```

### Good

```tsx
<Checkbox variant='primary' isSelected={on} onChange={setOn}>
  <Checkbox.Indicator>
    <Check strokeWidth={3} />
  </Checkbox.Indicator>
</Checkbox>
```

Не переопределяйте `--checkbox-*` на родителе. Не кладите `Typography` внутрь контрола. Не используйте DOM `checked` / `disabled` — только `isSelected` / `isDisabled`.