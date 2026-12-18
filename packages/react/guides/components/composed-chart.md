# ComposedChart — agent guide

## Назначение

Bar + Line + Area на общих осях. Две шкалы: `yAxisId` + второй `YAxis orientation="right"`.

## Import

```ts
import { ComposedChart } from '@mosuk/ui/components/ComposedChart';
```

## Анатомия

```tsx
<ComposedChart data={rows} className="h-64 w-full">
  <ComposedChart.YAxis yAxisId="left" width={30} />
  <ComposedChart.YAxis yAxisId="right" orientation="right" />
  <ComposedChart.Bar yAxisId="left" dataKey="orders" fill="var(--color-chart-2)" />
  <ComposedChart.Line yAxisId="right" dataKey="revenue" stroke="var(--color-chart-1)" />
</ComposedChart>
```

## Как собрать

1. Docs slug `composed-chart`.
2. Связывайте `yAxisId` на серии и оси.
3. Порядок children: заливка/бары, затем линии сверху.

## Токены

`--composed-chart-tick`, `--composed-chart-grid`, `--composed-chart-cursor`, `--composed-chart-dot-stroke`.

## Anti-patterns

- Bar и Line с разными масштабами без второй оси

## Demo paths

`demo/main.md`, `demo/area-line.md`, `demo/stacked-bar-line.md` в kit.

## Соседи

`bar-chart`, `line-chart`, `chart-legend`