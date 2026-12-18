# RadarChart — agent guide

## Назначение

Паутинка: несколько метрик по осям. Слоты: Grid, AngleAxis, RadiusAxis?, Radar.

## Import

```ts
import { RadarChart } from '@mosuk/ui/components/RadarChart';
```

## Анатомия

```tsx
<RadarChart data={rows} className="h-80 max-w-md">
  <RadarChart.AngleAxis dataKey="skill" />
  <RadarChart.Radar name="A" dataKey="a" stroke="var(--color-chart-1)" fill="var(--color-chart-1)" fillOpacity={0.2} />
</RadarChart>
```

## Как собрать

1. Docs slug `radar-chart`.
2. `RadiusAxis domain={[0, 100]}` для сравнимой шкалы.
3. Низкий `fillOpacity` при нескольких Radar.

## Токены

`--radar-chart-tick`, `--radar-chart-grid`.

## Anti-patterns

- Нет AngleAxis `dataKey`
- Таблица не дублирует значения (a11y)

## Host size

`className="h-80 max-w-md"` — квадратный контейнер для polar.

## Соседи

`chart-legend`, `chart-tooltip`