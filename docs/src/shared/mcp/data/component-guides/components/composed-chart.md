# ComposedChart — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ComposedChart';
```

## Анатомия

```tsx
import { ComposedChart } from 'mosuk-ui/components/ComposedChart';

<ComposedChart>
  <ComposedChart.Grid />
  <ComposedChart.XAxis />
  <ComposedChart.YAxis />
  <ComposedChart.Bar />
  <ComposedChart.Line />
  <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
</ComposedChart>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `composed-chart` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { ComposedChart } from 'mosuk-ui/components/ComposedChart';

<ComposedChart data={COMPOSED}>
  <ComposedChart.Bar dataKey='revenue' fill='var(--color-chart-2)' />
  <ComposedChart.Line dataKey='target' stroke='var(--color-chart-1)' dot={false} />
</ComposedChart>
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/chart-legend` → `mosuk-ui/components/chart-legend`
- `components/chart-tooltip` → `mosuk-ui/components/chart-tooltip`
