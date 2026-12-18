# ChartLegend — agent guide

## Назначение

Подписи серий графика: Item + Indicator + Label. Корень задаёт `indicator` dot|line; `tone` 1–5 → chart palette.

## Import

```ts
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';
```

## Анатомия

```tsx
<ChartLegend indicator="dot">
  <ChartLegend.Item>
    <ChartLegend.Indicator tone="2" />
    <ChartLegend.Label>Revenue</ChartLegend.Label>
  </ChartLegend.Item>
</ChartLegend>
```

## Как собрать

1. Docs slug `chart-legend`.
2. `ChartLegend.ENUMS.Tone` / `ENUMS.Indicator` для типов.
3. `data-indicator` на корне, `data-tone` на Indicator.

## Токены

`--chart-legend-muted`, `--chart-legend-swatch` (per tone).

## Anti-patterns

- Случайный markup вместо Item/Label
- inline background вместо `tone`

## Соседи

Все `*-chart` компоненты, `chart-tooltip`