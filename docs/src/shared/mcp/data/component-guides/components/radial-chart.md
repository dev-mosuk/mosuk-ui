# RadialChart — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/RadialChart';
```

## Анатомия

```tsx
import { RadialChart } from 'mosuk-ui/components/RadialChart';

<RadialChart>
  <RadialChart.Bar dataKey='value'>
    <RadialChart.Cell />
  </RadialChart.Bar>
  <RadialChart.Tooltip content={<RadialChart.TooltipContent />} />
</RadialChart>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `radial-chart` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { RadialChart } from 'mosuk-ui/components/RadialChart';

<RadialChart data={RADIAL_RINGS} className='h-72 w-full'>
  <RadialChart.Bar dataKey='value' background />
</RadialChart>
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/chart-tooltip` → `mosuk-ui/components/chart-tooltip`
