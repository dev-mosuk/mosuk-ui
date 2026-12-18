# ChartTooltip — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ChartTooltip';
```

## Анатомия

```tsx
import { ChartTooltip } from 'mosuk-ui/components/ChartTooltip';

<ChartTooltip>
  <ChartTooltip.Header />
  <ChartTooltip.Item>
    <ChartTooltip.Indicator />
    <ChartTooltip.Label />
    <ChartTooltip.Value />
  </ChartTooltip.Item>
</ChartTooltip>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `chart-tooltip` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { ChartTooltip } from 'mosuk-ui/components/ChartTooltip';

<ChartTooltip variant='primary'>
  <ChartTooltip.Header>Jan</ChartTooltip.Header>
  <ChartTooltip.Item>
    <ChartTooltip.Indicator color='var(--color-chart-1)' />
    <ChartTooltip.Label>Online</ChartTooltip.Label>
    <ChartTooltip.Value>$4.2k</ChartTooltip.Value>
  </ChartTooltip.Item>
</ChartTooltip>
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/line-chart` → `mosuk-ui/components/line-chart`
