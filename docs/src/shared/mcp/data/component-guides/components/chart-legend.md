# ChartLegend — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ChartLegend';
```

## Анатомия

```tsx
import { ChartLegend } from 'mosuk-ui/components/ChartLegend';

<ChartLegend>
  <ChartLegend.Item>
    <ChartLegend.Indicator />
    <ChartLegend.Label />
  </ChartLegend.Item>
</ChartLegend>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `chart-legend` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { ChartLegend } from 'mosuk-ui/components/ChartLegend';

<ChartLegend className='justify-center'>
  <ChartLegend.Item>
    <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart1} />
    <ChartLegend.Label>High</ChartLegend.Label>
  </ChartLegend.Item>
</ChartLegend>
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/line-chart` → `mosuk-ui/components/line-chart`
