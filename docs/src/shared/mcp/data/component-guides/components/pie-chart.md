# PieChart — agent guide

## Назначение

Графики recharts. Peer `recharts` обязателен; данные и оси — снаружи kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/PieChart';
```

## Анатомия

```tsx
import { PieChart } from 'mosuk-ui/components/PieChart';

<PieChart>
  <PieChart.Pie dataKey='value' nameKey='name'>
    <PieChart.Cell />
  </PieChart.Pie>
  <PieChart.Tooltip content={<PieChart.TooltipContent />} />
</PieChart>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `pie-chart` — Props и Example.
2. Подключи `recharts` peer в проекте.
3. Данные и форматтеры — в приложении; kit — оболочка и тема.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { PieChart } from 'mosuk-ui/components/PieChart';

<PieChart className='h-72 w-full'>
  <PieChart.Pie data={PIE_SHARE} dataKey='value' nameKey='name'>
    {PIE_SHARE.map((entry, index) => (
      <PieChart.Cell key={index} fill={entry.fill} />
    ))}
  </PieChart.Pie>
</PieChart>
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/chart-legend` → `mosuk-ui/components/chart-legend`
- `components/chart-tooltip` → `mosuk-ui/components/chart-tooltip`
