# Calendar — agent guide

## Назначение

Сетка дат (RAC), year picker, range/single. Значения `@internationalized/date`.

## Import

```ts
import { Calendar } from '@mosuk/ui/components/Calendar';
```

## Анатомия

```tsx
<Calendar variant="outline" value={date} onChange={setDate}>
  <Calendar.Header>
    <Calendar.NavButton slot="previous" />
    <Calendar.Heading />
    <Calendar.NavButton slot="next" />
  </Calendar.Header>
  <Calendar.Grid>
    <Calendar.GridHeader />
    <Calendar.GridBody />
  </Calendar.Grid>
</Calendar>
```

## Как собрать (агент)

1. `get_component_docs` slug `calendar`.
2. Ячейки только `Calendar.Cell`, не `<button>`.
3. `variant`, year picker props на корне.

## Стили

`--calendar-selected-bg`, `--calendar-variant` — модуль/утилита. Не parent `--calendar-*`.

## Bad

```tsx
<Calendar.GridBody>{(d) => <button>{d.day}</button>}</Calendar.GridBody>
```

## Good

```tsx
<Calendar.GridBody>{(date) => <Calendar.Cell date={date}><Calendar.CellIndicator /></Calendar.Cell>}</Calendar.GridBody>
```

## Anti-patterns

- Native Date без DateValue в API
- Кастомные ячейки
- Переопределение `--calendar-selected-bg` на parent