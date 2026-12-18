# Calendar — agent guide

## Назначение

Ввод значения: поле, select, upload. Связку label/hint — через fieldset/hint/typography снаружи поля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Calendar';
```

## Анатомия

```tsx
import { Calendar } from 'mosuk-ui/components/Calendar';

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

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `calendar` — Props и Example.
2. Значение через props feature; validation — снаружи или fieldset.
3. Не Typography внутри input/textarea.
4. `size`, `variant`, `isDisabled` на host поля.

## Встроенные стили / children

Host поля задаёт высоту, placeholder, focus. Без Typography внутри value.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Calendar } from 'mosuk-ui/components/Calendar';

export default function Example() {
  return (
    <Calendar aria-label='Дата' variant='outline'>
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        <Calendar.Heading />
        <Calendar.NavButton slot='next' />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader>
          {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
        </Calendar.GridHeader>
        <Calendar.GridBody>
          {(date) => <Calendar.Cell date={date} />}
        </Calendar.GridBody>
      </Calendar.Grid>
    </Calendar>
  );
}
```

## Anti-patterns

- Typography внутри input
- Дублирование height через size-* utilities
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/input` → `mosuk-ui/components/input`
