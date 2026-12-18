# AreaChart — agent guide

## Назначение

Тренд с заливкой под линией (Recharts Area). Слоты: Grid, XAxis, YAxis, Area, Tooltip, TooltipContent.

## Import

```ts
import { AreaChart } from '@mosuk/ui/components/AreaChart';
```

## Анатомия

```tsx
<AreaChart data={points} className="h-64 w-full">
  <AreaChart.Grid vertical={false} />
  <AreaChart.XAxis dataKey="month" />
  <AreaChart.YAxis width={30} />
  <AreaChart.Area dataKey="value" stroke="var(--color-chart-2)" fill="var(--color-chart-2)" fillOpacity={0.25} />
  <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
</AreaChart>
```

## Как собрать (агент)

1. `get_component_docs` slug `area-chart` — полный overview.
2. Обязательно `className` с высотой на корне.
3. Оси: `isHidden`, не Recharts `hide`.
4. Цвета на `Area`: `stroke` / `fill`, палитра `--color-chart-N`.
5. Tooltip: `<AreaChart.TooltipContent />` или `ChartTooltip`.

## Стили / токены

Корень: `mosuk-area-chart`. CSS: `--area-chart-tick`, `--area-chart-grid`, `--area-chart-cursor`, `--area-chart-dot-stroke`.

## Anti-patterns

- Нет высоты на host
- `hide` на оси вместо `isHidden`
- Только цвет без легенды/tooltip для нескольких серий

## Соседи

`line-chart`, `composed-chart`, `chart-legend`, `chart-tooltip`