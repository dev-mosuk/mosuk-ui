# PieChart — agent guide

## Назначение

Доли от целого. **data на `PieChart.Pie`**, не на корень. Цвета — `PieChart.Cell`.

## Import

```ts
import { PieChart } from '@mosuk/ui/components/PieChart';
```

## Анатомия

```tsx
<PieChart className="h-72 max-w-sm">
  <PieChart.Pie data={segments} dataKey="value" nameKey="name" outerRadius="80%">
    <PieChart.Cell fill="var(--color-chart-1)" />
  </PieChart.Pie>
  <PieChart.Tooltip content={<PieChart.TooltipContent />} />
</PieChart>
```

## Как собрать

1. Docs slug `pie-chart`.
2. Donut: `innerRadius` + `PieChart.Label position="center"`.
3. Легенда `ChartLegend` для a11y.

## Токены

`--pie-chart-label`, `--pie-chart-label-line`, `--pie-chart-center`.

## Anti-patterns

- `data` на корневой PieChart
- Много сегментов без «Other»

## Соседи

`radial-chart`, `chart-legend`, `chart-tooltip`