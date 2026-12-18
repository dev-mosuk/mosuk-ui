# AreaChart

Линейный график с заливкой под кривой. Обёртка над Recharts с токенами @mosuk/ui для сетки, осей, курсора и активной точки.

```tsx
import { AreaChart } from '@mosuk/ui/components/AreaChart';
```

Legacy (deprecated): `@mosuk/ui/components/area-chart` — тот же API, предпочтительен PascalCase путь.

## Когда использовать

- Динамика одной или нескольких числовых метрик во времени или по категориям, когда важен **объём** под линией (тренд + «масса» значения).
- Дашборды KPI, воронки, трафик, выручка — особенно если сравниваете несколько серий с полупрозрачной заливкой или `stackId` для стека.
- Компактные sparkline: скройте оси через `isHidden`, оставьте только `Area` и при необходимости tooltip.

Не подходит для долей от целого (PieChart), для чистого сравнения столбцов без заливки (BarChart) и для смешанных типов на одних осях (ComposedChart).

## Anatomy

Составной компонент: данные и размер задаёте на корне, серии и оси — дочерними слотами.

```tsx
<AreaChart data={points} className='h-64 w-full'>
  <AreaChart.Grid vertical={false} />
  <AreaChart.XAxis dataKey='month' />
  <AreaChart.YAxis width={30} />
  <AreaChart.Area type='monotone' dataKey='value' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' />
  <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
</AreaChart>
```

| Часть | Роль |
| --- | --- |
| `AreaChart` | `ResponsiveContainer` + Recharts `AreaChart`, класс `mosuk-area-chart` |
| `Grid` | Декартова сетка |
| `XAxis` / `YAxis` | Оси; вместо Recharts `hide` — `isHidden` |
| `Area` | Серия заливки |
| `Tooltip` | Обёртка Recharts Tooltip |
| `TooltipContent` | Авто-разметка через `ChartTooltip.Content` |

## Usage

1. Передайте `data` — массив объектов с полями осей и серий.
2. Задайте явную высоту на корне (`className='h-64 w-full'`), иначе контейнер схлопнется.
3. Укажите `dataKey` на `XAxis` и на каждом `Area`.
4. Цвета серий — `stroke` / `fill` с `var(--color-chart-N)` или своими токенами.
5. Tooltip: `content={<AreaChart.TooltipContent />}` или кастомный `ChartTooltip`.

Корневой `margin` по умолчанию `{ top: 8, right: 8, bottom: 0, left: 0 }`. Ширина оси Y без `width` подстраивается адаптером (`AREA_CHART_Y_AXIS_DEFAULT_WIDTH`).

## Examples

### Одна серия и сетка

```tsx
'use client';

import { AreaChart } from '@mosuk/ui/components/AreaChart';

const REVENUE_BY_MONTH = [
  { month: 'Jan', value: 28 },
  { month: 'Feb', value: 32 },
  { month: 'Mar', value: 41 },
  { month: 'Apr', value: 36 },
  { month: 'May', value: 48 },
  { month: 'Jun', value: 52 },
];

export default function RevenueArea() {
  return (
    <AreaChart data={REVENUE_BY_MONTH} className='h-64 w-full'>
      <AreaChart.Grid vertical={false} />
      <AreaChart.XAxis dataKey='month' />
      <AreaChart.YAxis width={30} />
      <AreaChart.Area
        type='monotone'
        dataKey='value'
        stroke='var(--color-chart-2)'
        fill='var(--color-chart-2)'
        fillOpacity={0.25}
      />
      <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
    </AreaChart>
  );
}
```

### Две серии

```tsx
const CHANNELS = [
  { month: 'Jan', mobile: 40, desktop: 24 },
  { month: 'Feb', mobile: 30, desktop: 38 },
  { month: 'Mar', mobile: 50, desktop: 42 },
];

<AreaChart data={CHANNELS} className='h-64 w-full'>
  <AreaChart.Grid vertical={false} />
  <AreaChart.XAxis dataKey='month' />
  <AreaChart.YAxis width={30} />
  <AreaChart.Area dataKey='mobile' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' fillOpacity={0.2} />
  <AreaChart.Area dataKey='desktop' stroke='var(--color-chart-3)' fill='var(--color-chart-3)' fillOpacity={0.2} />
  <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
</AreaChart>
```

### Стек и sparkline

```tsx
<AreaChart data={CHANNELS} className='h-24 w-full'>
  <AreaChart.XAxis dataKey='month' isHidden />
  <AreaChart.YAxis isHidden />
  <AreaChart.Area dataKey='mobile' stackId='a' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' />
  <AreaChart.Area dataKey='desktop' stackId='a' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' />
</AreaChart>
```

## Styling

### Пропсы, влияющие на вид

| Проп | Где | Эффект |
| --- | --- | --- |
| `className` | `AreaChart` | Размер (`h-*`, `w-full`), layout родителя |
| `margin` | `AreaChart` | Отступ plot area внутри SVG |
| `stroke`, `fill`, `fillOpacity` | `Area` | Цвет и прозрачность серии |
| `vertical` | `Grid` | Вертикальные линии сетки |
| `width`, `isHidden` | `YAxis` | Ширина подписей / скрытие оси |
| `isHidden` | `XAxis` | Sparkline без подписей |
| `indicator`, `isHeaderHidden` | `TooltipContent` | Вид tooltip (см. ChartTooltip) |

### data-* и классы корня

| Атрибут / класс | Кто задаёт |
| --- | --- |
| `mosuk-area-chart` | корень `AreaChart` |
| `group/area-chart` | корень (Tailwind group) |

Recharts tooltip wrapper не получает kit `data-*`; стили tooltip — через `ChartTooltip` (`data-variant`, `data-indicator`).

### CSS-переменные (`styles.module.css`)

Задаются в `:root` и переопределяются в `[data-theme='dark']` на корне документа. Потребляются внутри `.areaChart`:

| Переменная | Назначение | Значение (light) |
| --- | --- | --- |
| `--area-chart-tick` | Подписи осей | `var(--color-zinc-500)` |
| `--area-chart-grid` | Линии сетки | mix zinc-400 15% |
| `--area-chart-cursor` | Линия курсора tooltip | `var(--color-zinc-400)` |
| `--area-chart-dot-stroke` | Обводка active dot | `var(--color-white)` |

Серии **не** читают эти токены — задавайте `stroke` / `fill` на `Area`. Палитра chart: `--color-chart-1` … `--color-chart-5` из глобальной темы.

Container query: `container: area-chart / inline-size` на `.areaChart`.

## API

### AreaChart

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `data` | `Record<string, string \| number>[]` | — | Точки графика |
| `margin` | `{ top?, right?, bottom?, left? }` | top 8, right 8, bottom 0, left 0 | Отступы chart area |
| `className` | `string` | — | Последний в цепочке; высота обязательна |
| `children` | `ReactNode` | — | Grid, оси, Area, Tooltip |
| … | `HTMLAttributes<HTMLDivElement>` | — | Прочие атрибуты div-оболочки |

### AreaChart.Grid

| Prop | Описание |
| --- | --- |
| `vertical` | Показать вертикальные линии |
| … | Пропы Recharts `CartesianGrid` |

### AreaChart.XAxis

| Prop | По умолчанию | Описание |
| --- | --- | --- |
| `dataKey` | — | Поле категории |
| `isHidden` | `false` | Скрыть ось (не использовать Recharts `hide`) |
| … | | Recharts `XAxis` |

### AreaChart.YAxis

| Prop | По умолчанию | Описание |
| --- | --- | --- |
| `width` | адаптер | Ширина оси |
| `isHidden` | `false` | Скрыть ось |
| … | | Recharts `YAxis` |

### AreaChart.Area

| Prop | Описание |
| --- | --- |
| `dataKey` | Ключ значения в `data` |
| `type`, `stackId`, `stroke`, `fill`, `fillOpacity` | Recharts `Area` |
| … | Полный набор Recharts `Area` |

### AreaChart.Tooltip / TooltipContent

| Компонент | Ключевые пропы |
| --- | --- |
| `Tooltip` | `content` — обычно `<AreaChart.TooltipContent />` + Recharts Tooltip |
| `TooltipContent` | `indicator`, `isHeaderHidden`, `labelFormatter`, `valueFormatter` (см. `ChartTooltip.Content`) |

## Accessibility

- График — преимущественно SVG без нативной семантики: **не полагайтесь** только на визуал. Дублируйте ключевые числа текстом рядом или в таблице.
- Tooltip по hover/focus Recharts: обеспечьте **видимый контраст** подписей (`--area-chart-tick`) и не используйте цвет как единственный различитель серий — добавьте легенду `ChartLegend` или подписи в tooltip.
- При скрытых осях (`isHidden`) сохраните **заголовок секции** (`Typography` / `fieldset` legend) с описанием метрики.
- `outline: none` на SVG и wrapper — фокус управляется Recharts; для клавиатурного доступа к данным рассмотрите альтернативное представление (summary, export).
- Уважайте `prefers-reduced-motion`: не добавляйте сторонние анимации на контейнер; Recharts-анимации ограничивайте пропом `isAnimationActive={false}` на `Area` при необходимости.

## Anti-patterns

### Плохо

```tsx
// Нет высоты — график не виден
<AreaChart data={data}>
  <AreaChart.Area dataKey='value' />
</AreaChart>

// Recharts hide вместо kit API
<AreaChart.XAxis dataKey='month' hide />

// Только цвет линии без подписи/легенды
<AreaChart.Area dataKey='a' stroke='red' />
<AreaChart.Area dataKey='b' stroke='green' />
```

### Хорошо

```tsx
<AreaChart data={data} className='h-64 w-full' aria-label='Выручка по месяцам'>
  <AreaChart.XAxis dataKey='month' />
  <AreaChart.YAxis width={36} />
  <AreaChart.Area dataKey='value' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.25} />
  <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
</AreaChart>
```