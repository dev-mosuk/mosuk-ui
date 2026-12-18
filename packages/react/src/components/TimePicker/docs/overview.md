# TimePicker

Импорт: `@mosuk/ui/components/TimePicker`

Legacy (deprecated): `@mosuk/ui/components/time-picker`.

```tsx
import { TimePicker } from '@mosuk/ui/components/TimePicker';
```

## Когда использовать

- Выбор времени суток (часы и минуты) в форме бронирования, расписания, напоминаний.
- Значение — `@internationalized/date` `Time`, не строка.

Для даты без времени — `Calendar`. Для произвольного текстового ввода — `Input`, не этот контрол.

## Anatomy

Leaf-компонент: один экспорт `TimePicker` без compound-слотов (`index.ts`).

```tsx
import { TimePicker } from '@mosuk/ui/components/TimePicker';

<TimePicker />
```

## Usage

```tsx
import { Time } from '@internationalized/date';
import { TimePicker } from '@mosuk/ui/components/TimePicker';

<TimePicker
  value={time}
  onChange={setTime}
  placeholder='09:30'
  aria-label='Время начала'
/>
```

Открытие списка: `isOpen` / `onOpenChange` или uncontrolled `defaultOpen`.

## Examples

### Uncontrolled

```tsx
'use client';

import { TimePicker } from '@mosuk/ui/components/TimePicker';

export default function Example() {
  return <TimePicker placeholder='--:--' />;
}
```

### Controlled

```tsx
'use client';

import { Time } from '@internationalized/date';
import classNames from 'classnames';
import { TimePicker } from '@mosuk/ui/components/TimePicker';
import { useState } from 'react';

export default function Example() {
  const [time, setTime] = useState<Time | null>(new Time(14, 30));

  return (
    <TimePicker
      className={classNames('w-40')}
      value={time}
      onChange={setTime}
      aria-label='Время'
    />
  );
}
```

### Disabled, read-only, invalid

```tsx
'use client';

import { TimePicker } from '@mosuk/ui/components/TimePicker';

export default function Example() {
  return (
    <div className='flex flex-col gap-3'>
      <TimePicker isDisabled />
      <TimePicker isReadOnly defaultValue={null} />
      <TimePicker isInvalid />
    </div>
  );
}
```

## Styling

### Props вместо самодельных классов

Публичного `size` нет. Высота задаётся токенами `--time-picker-size-prop` (default 9) внутри модуля. Ошибка — `isInvalid`, не красный `className`.

### data-*

| Атрибут | Когда |
| --- | --- |
| `data-invalid` | `isInvalid` |
| `data-disabled` | `isDisabled` |
| `data-readonly` | `isReadOnly` |
| `data-placeholder` | Нет значения (`value == null`) |
| `data-value`, `data-highlighted` | Опции в списке времени |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--time-picker-size-prop` | Стили модуля (9), не prop |
| `--time-picker-size` | Нет публичной утилиты в `utilities.css` |
| `--time-picker-bg` | Модуль / `data-theme` / `data-invalid` |
| `--time-picker-bg-hover` | Модуль |
| `--time-picker-color` | Модуль |
| `--time-picker-placeholder` | Модуль / invalid |
| `--time-picker-border` | Модуль |
| `--time-picker-option-bg` | Модуль (колонки часов/минут) |
| `--time-picker-option-bg-hover` | Модуль |

Не переопределяйте `--time-picker-bg` на wrapper — используйте `isInvalid` и тему.

### className layout only

`w-*`, `max-w-*`, margin. Без `text-sm` / `bg-zinc-*` на триггере.

## API

### TimePicker

| Prop | Тип |
| --- | --- |
| `placeholder` | `string` (default `'--:--'`) |
| `value` | `Time \| null \| undefined` |
| `defaultValue` | `Time \| null \| undefined` |
| `onChange` | `(value: Time \| null) => void` |
| `isDisabled` | `boolean` |
| `isReadOnly` | `boolean` |
| `isInvalid` | `boolean` |
| `defaultOpen` | `boolean` |
| `isOpen` | `boolean \| undefined` |
| `onOpenChange` | `(isOpen: boolean) => void` |
| `id` | `string \| undefined` |
| `className` | `string \| undefined` |
| `style` | `CSSProperties \| undefined` |
| `aria-label` | `string \| undefined` |
| `aria-labelledby` | `string \| undefined` |
| `aria-describedby` | `string \| undefined` |
| `ref` | `Ref<HTMLButtonElement> \| undefined` |

## Accessibility

- Триггер — кнопка; задайте `aria-label` или `aria-labelledby`.
- `isInvalid` визуально и для вспомогательных технологий (invalid-состояние в стилях).
- Список времени: клавиатура (стрелки, Enter) в реализации компонента; не дублируйте второй скрытый input.

## Anti-patterns

### Bad

```tsx
<div className='[--time-picker-bg:theme(colors.zinc.800)]'>
  <TimePicker className='bg-zinc-800 text-white border-zinc-600' />
</div>
```

### Good

```tsx
<TimePicker
  value={time}
  onChange={setTime}
  isInvalid={!isValid}
  aria-labelledby='time-label'
/>
```

Без выдуманного prop `size`. Без parent `--time-picker-*`. Значение — `Time`, не `"14:30"` string.