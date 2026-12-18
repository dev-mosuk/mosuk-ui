# BarChart — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/BarChart';
```

## Анатомия

```tsx
import { BarChart } from 'mosuk-ui/components/BarChart';

<BarChart>
  <BarChart.Grid />
  <BarChart.XAxis />
  <BarChart.YAxis />
  <BarChart.Bar />
  <BarChart.Tooltip content={<BarChart.TooltipContent />} />
</BarChart>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `bar-chart` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { BarChart } from 'mosuk-ui/components/BarChart';

export default function Example() {
  return (
    <BarChart data={MONTHS_VALUE} className='h-64 w-full'>
      <BarChart.Grid vertical={false} />
      <BarChart.XAxis dataKey='month' />
      <BarChart.YAxis width={30} />
      <BarChart.Bar dataKey='value' fill='var(--color-chart-2)' radius={[6, 6, 0, 0]} />
      <BarChart.Tooltip content={<BarChart.TooltipContent />} />
    </BarChart>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/chart-legend` → `mosuk-ui/components/chart-legend`
- `components/chart-tooltip` → `mosuk-ui/components/chart-tooltip`
