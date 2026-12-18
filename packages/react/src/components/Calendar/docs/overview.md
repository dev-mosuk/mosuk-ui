# Calendar

Импорт: `@mosuk/ui/components/Calendar`

Legacy (deprecated): `@mosuk/ui/components/calendar`.

```tsx
import { Calendar } from '@mosuk/ui/components/Calendar';
```

## Когда использовать

- Выбор даты или диапазона в сетке (месяц, неделя, день — через `visibleDuration` RAC).
- Выбор года через встроенный year picker.

Время суток — `TimePicker`. Только список дат без сетки — другой паттерн (не этот компонент).

## Anatomy

```tsx
import { Calendar } from '@mosuk/ui/components/Calendar';

<Calendar>
  <Calendar.Header>
    <Calendar.NavButton />
    <Calendar.Heading />
    <Calendar.NavButton />
  </Calendar.Header>
  <Calendar.Grid>
    <Calendar.GridHeader>
      <Calendar.HeaderCell />
    </Calendar.GridHeader>
    <Calendar.GridBody>
      <Calendar.Cell>
        <Calendar.CellIndicator />
      </Calendar.Cell>
    </Calendar.GridBody>
  </Calendar.Grid>
  <Calendar.YearPickerTrigger>
    <Calendar.YearPickerTriggerHeading />
    <Calendar.YearPickerTriggerIndicator />
  </Calendar.YearPickerTrigger>
  <Calendar.YearPickerGrid>
    <Calendar.YearPickerGridBody>
      <Calendar.YearPickerCell />
    </Calendar.YearPickerGridBody>
  </Calendar.YearPickerGrid>
</Calendar>
```

`Calendar.ENUMS.Variant`.

## Usage

```tsx
import { CalendarDate } from '@internationalized/date';
import { Calendar } from '@mosuk/ui/components/Calendar';

<Calendar
  variant='outline'
  value={date}
  onChange={setDate}
  minValue={new CalendarDate(2024, 1, 1)}
/>
```

Year picker: `isYearPickerOpen` / `onYearPickerOpenChange` / `defaultYearPickerOpen`.

## Examples

### Single month

```tsx
'use client';

import { CalendarDate } from '@internationalized/date';
import classNames from 'classnames';
import { Calendar } from '@mosuk/ui/components/Calendar';
import { useState } from 'react';

export default function Example() {
  const [value, setValue] = useState<CalendarDate | null>(
    new CalendarDate(2026, 3, 15),
  );

  return (
    <Calendar
      className={classNames('w-fit')}
      variant='outline'
      value={value}
      onChange={setValue}
    >
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        <Calendar.Heading />
        <Calendar.NavButton slot='next' />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader />
        <Calendar.GridBody>
          {(date) => (
            <Calendar.Cell date={date}>
              <Calendar.CellIndicator />
            </Calendar.Cell>
          )}
        </Calendar.GridBody>
      </Calendar.Grid>
    </Calendar>
  );
}
```

### Range selectionMode

```tsx
'use client';

import { Calendar } from '@mosuk/ui/components/Calendar';

export default function Example() {
  return (
    <Calendar selectionMode='range' variant='secondary'>
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        <Calendar.Heading />
        <Calendar.NavButton slot='next' />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader />
        <Calendar.GridBody />
      </Calendar.Grid>
    </Calendar>
  );
}
```

### Unavailable dates

```tsx
'use client';

import { CalendarDate } from '@internationalized/date';
import { Calendar } from '@mosuk/ui/components/Calendar';
import { isWeekend } from '@internationalized/date';

export default function Example() {
  return (
    <Calendar
      isDateUnavailable={(date) => isWeekend(date, 'ru-RU')}
      variant='ghost'
    >
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        <Calendar.Heading />
        <Calendar.NavButton slot='next' />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader />
        <Calendar.GridBody />
      </Calendar.Grid>
    </Calendar>
  );
}
```

### Year picker open

```tsx
'use client';

import { Calendar } from '@mosuk/ui/components/Calendar';

export default function Example() {
  return (
    <Calendar defaultYearPickerOpen variant='primary'>
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        <Calendar.Heading />
        <Calendar.NavButton slot='next' />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader />
        <Calendar.GridBody />
      </Calendar.Grid>
      <Calendar.YearPickerTrigger>
        <Calendar.YearPickerTriggerHeading />
        <Calendar.YearPickerTriggerIndicator />
      </Calendar.YearPickerTrigger>
      <Calendar.YearPickerGrid>
        <Calendar.YearPickerGridBody />
      </Calendar.YearPickerGrid>
    </Calendar>
  );
}
```

## Styling

### Props вместо самодельных классов

`variant` на `Calendar`: `primary` | `secondary` | `outline` | `ghost`. Состояния ячеек — RAC (`isDisabled`, `isDateUnavailable`), не кастомные классы на каждую дату.

Утилита: `calendar-variant-*` → `--calendar-variant`.

### data-*

`data-variant` на корне; ячейки RAC — `data-selected`, `data-disabled`, `data-unavailable`, `data-outside-month`, …

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--calendar-variant` | Утилита |
| `--calendar-bg` | Модуль / variant |
| `--calendar-border` | Модуль |
| `--calendar-color` | Модуль |
| `--calendar-muted` | Модуль |
| `--calendar-hover` | Модуль |
| `--calendar-pressed` | Модуль |
| `--calendar-outline` | Модуль |
| `--calendar-selected-bg` | Модуль |
| `--calendar-selected-bg-hover` | Модуль |
| `--calendar-selected-color` | Модуль |
| `--calendar-today-bg` | Модуль |
| `--calendar-today-color` | Модуль |
| `--calendar-year-grid-bg` | Модуль (year picker) |

### className layout only

`w-fit`, margin wrapper; не `--calendar-selected-bg` на parent.

## API

### Calendar

| Prop | Тип |
| --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` |
| `defaultYearPickerOpen` | `boolean` |
| `isYearPickerOpen` | `boolean \| undefined` |
| `onYearPickerOpenChange` | `(isOpen: boolean) => void` |
| `className` | RAC className |
| `ref` | `Ref<HTMLDivElement>` |

Плюс props `react-aria-components/Calendar`: `value`, `defaultValue`, `onChange`, `minValue`, `maxValue`, `isDisabled`, `isReadOnly`, `selectionMode`, `visibleDuration`, `firstDayOfWeek`, `isDateUnavailable`, `pageBehavior`, …

### Calendar.Header / Heading / NavButton

Типы из соответствующих `component.interface.ts` (части — RAC re-exports).

### Calendar.Grid / GridHeader / GridBody / HeaderCell

RAC grid props.

### Calendar.Cell / CellIndicator

`CalendarCellProps` = RAC `CalendarCellProps`.

### Calendar.YearPicker*

Отдельные interfaces фичи (trigger, grid, cell).

## Accessibility

- Сетка — keyboard RAC (стрелки, Page Up/Down).
- `Calendar.NavButton` с `slot='previous' | 'next'`.
- Объявляйте unavailable через `isDateUnavailable`, не только визуально.

## Anti-patterns

### Bad

```tsx
<div className='[--calendar-selected-bg:red]'>
  <Calendar>
    <Calendar.GridBody>
      {(date) => (
        <button className='bg-red-500 text-white' onClick={...}>
          {date.day}
        </button>
      )}
    </Calendar.GridBody>
  </Calendar>
</div>
```

### Good

```tsx
<Calendar variant='outline' value={value} onChange={setValue}>
  <Calendar.Header>...</Calendar.Header>
  <Calendar.Grid>
    <Calendar.GridHeader />
    <Calendar.GridBody>
      {(date) => (
        <Calendar.Cell date={date}>
          <Calendar.CellIndicator />
        </Calendar.Cell>
      )}
    </Calendar.GridBody>
  </Calendar.Grid>
</Calendar>
```

Без самодельных ячеек-button. Без parent `--calendar-*`. Значения — `DateValue` / `CalendarDate`, не `Date` без конвертации в доке примеров kit.