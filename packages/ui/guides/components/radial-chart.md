# RadialChart — agent guide

## Назначение

Кольца и gauge (RadialBar). Радиусы и углы на **корне**: `innerRadius`, `outerRadius`, `startAngle`, `endAngle`.

## Import

```ts
import { RadialChart } from '@mosuk/ui/components/RadialChart';
```

## Анатомия

```tsx
<RadialChart data={[{ value: 72 }]} innerRadius="70%" outerRadius="100%" startAngle={90} endAngle={-270} className="h-48 w-48">
  <RadialChart.Bar dataKey="value" background cornerRadius={8} fill="var(--color-chart-2)" />
</RadialChart>
```

## Как собрать

1. Docs slug `radial-chart`.
2. Квадратный host для круглого кольца.
3. Gauge: `startAngle={180}` `endAngle={0}` + `AngleAxis domain={[0,100]}`.
4. Дорожка: `--radial-chart-track` через `background` на Bar.

## Anti-patterns

- Нет height/width
- Путать с PieChart

## Gauge angles

`startAngle={180}` `endAngle={0}` — полудуга сверху.

Полное кольцо: `startAngle={90}` `endAngle={-270}`.

## Docs route

Сайт: `/components/RadialChart`.

## Соседи

`pie-chart`, `chart-legend`