# RadarChart — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/RadarChart';
```

## Анатомия

```tsx
import { RadarChart } from 'mosuk-ui/components/RadarChart';

<RadarChart>
  <RadarChart.Grid />
  <RadarChart.AngleAxis />
  <RadarChart.Radar />
  <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
</RadarChart>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `radar-chart` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { RadarChart } from 'mosuk-ui/components/RadarChart';

<RadarChart data={RADAR_SKILLS} className='h-72 w-full'>
  <RadarChart.Radar dataKey='a' fillOpacity={0.3} />
</RadarChart>
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/chart-tooltip` → `mosuk-ui/components/chart-tooltip`
