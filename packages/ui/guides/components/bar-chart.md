# BarChart — agent guide

## Назначение

Столбцы для сравнения категорий. Уникально: `layout` `'horizontal' | 'vertical'` (vertical = горизонтальные бары).

## Import

```ts
import { BarChart } from '@mosuk/ui/components/BarChart';
```

## Анатомия

```tsx
<BarChart data={rows} className="h-64 w-full">
  <BarChart.XAxis dataKey="month" />
  <BarChart.YAxis width={30} />
  <BarChart.Bar dataKey="sales" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
  <BarChart.Tooltip content={<BarChart.TooltipContent />} />
</BarChart>
```

## Как собрать

1. `get_component_docs` slug `bar-chart`.
2. Horizontal bars: `layout="vertical"`, `XAxis type="number"`, `YAxis type="category" dataKey="…"`.
3. Stack: общий `stackId` на `Bar`.
4. Курсор tooltip — заливка `--bar-chart-cursor` (не stroke).

## Anti-patterns

- Vertical layout с категорией на X без смены типов осей
- Одинаковый `fill` у разных серий

## Пример данных

```ts
const rows = [{ month: 'Jan', sales: 186 }];
```

## Соседи

`composed-chart`, `chart-legend`, `chart-tooltip`