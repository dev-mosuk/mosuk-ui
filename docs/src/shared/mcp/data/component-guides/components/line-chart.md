# LineChart — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/LineChart';
```

## Анатомия

```tsx
import { LineChart } from 'mosuk-ui/components/LineChart';

<LineChart>
  <LineChart.Grid />
  <LineChart.XAxis />
  <LineChart.YAxis />
  <LineChart.Line />
  <LineChart.Tooltip content={<LineChart.TooltipContent />} />
</LineChart>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `line-chart` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { LineChart } from 'mosuk-ui/components/LineChart';

<LineChart data={MONTHS_VALUE} className='h-64 w-full'>
  <LineChart.Line type='monotone' dataKey='value' stroke='var(--color-chart-2)' strokeWidth={2} dot={false} />
  <LineChart.Tooltip content={<LineChart.TooltipContent />} />
</LineChart>
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/chart-legend` → `mosuk-ui/components/chart-legend`
- `components/chart-tooltip` → `mosuk-ui/components/chart-tooltip`
