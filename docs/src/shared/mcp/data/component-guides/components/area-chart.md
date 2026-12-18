# AreaChart — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/AreaChart';
```

## Анатомия

```tsx
import { AreaChart } from 'mosuk-ui/components/AreaChart';

<AreaChart>
  <AreaChart.Grid />
  <AreaChart.XAxis />
  <AreaChart.YAxis />
  <AreaChart.Area />
  <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
</AreaChart>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `area-chart` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { AreaChart } from 'mosuk-ui/components/AreaChart';

export default function Example() {
  return (
    <AreaChart data={MONTHS_VALUE} className='h-64 w-full'>
      <AreaChart.Grid vertical={false} />
      <AreaChart.XAxis dataKey='month' />
      <AreaChart.YAxis width={30} />
      <AreaChart.Area type='monotone' dataKey='value' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.25} />
      <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
    </AreaChart>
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
