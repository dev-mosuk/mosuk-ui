# LineChart — agent guide

## Назначение

Тренды линиями без заливки. Слот серии: `LineChart.Line`.

## Import

```ts
import { LineChart } from '@mosuk/ui/components/LineChart';
```

## Анатомия

```tsx
<LineChart data={points} className="h-64 w-full">
  <LineChart.Line dataKey="p95" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} />
  <LineChart.Tooltip content={<LineChart.TooltipContent />} />
</LineChart>
```

## Как собрать

1. Docs slug `line-chart`.
2. Несколько серий — разные `stroke` / `strokeDasharray`.
3. Sparkline: `XAxis`/`YAxis` `isHidden`, малый `h-12`.
4. Active dot: `--line-chart-dot-stroke`.

## Anti-patterns

- `YAxis hide` → `isHidden`
- Серии только по цвету без штриха/легенды

## Форматтер

Передайте `valueFormatter` на `LineChart.TooltipContent` для единиц (ms, %).

## Docs route

Сайт: `/components/LineChart` (PascalCase route).

## Соседи

`area-chart`, `composed-chart`, `chart-legend`