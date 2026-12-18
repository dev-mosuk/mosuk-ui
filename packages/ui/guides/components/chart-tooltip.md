# ChartTooltip — agent guide

## Назначение

UI tooltip для charts: compound Header/Item/Indicator/Label/Value + авто `Content` для Recharts payload.

## Import

```ts
import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';
```

## Анатомия

```tsx
<ChartTooltip variant="primary" indicator="dot">
  <ChartTooltip.Header>Q1</ChartTooltip.Header>
  <ChartTooltip.Item>
    <ChartTooltip.Indicator color="var(--color-chart-2)" />
    <ChartTooltip.Label>Revenue</ChartTooltip.Label>
    <ChartTooltip.Value>12k</ChartTooltip.Value>
  </ChartTooltip.Item>
</ChartTooltip>
```

## Как собрать

1. Docs slug `chart-tooltip`.
2. `isActive={false}` — null (для inactive demo).
3. В charts: `*.TooltipContent` проксирует `ChartTooltip.Content`.
4. `variant` → `data-variant` → `--tooltip-*`.

## Токены

`--tooltip-bg`, `--chart-tooltip-muted`, `--chart-tooltip-indicator` (override `color` на Indicator).

## Anti-patterns

- Tailwind bg на host поверх variant
- Единственный источник числа только в hover tooltip

## Соседи

Все chart `TooltipContent`, kit `Tooltip`