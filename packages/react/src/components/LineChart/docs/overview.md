# LineChart

Линейный график для непрерывных трендов и сравнения серий без заливки под кривой. Слоты осей, сетки и `Line` совместимы по смыслу с AreaChart, но визуал курсора и active dot настроен под линии.

```tsx
import { LineChart } from '@mosuk/ui/components/LineChart';
```

Legacy (deprecated): `@mosuk/ui/components/line-chart`.

## Когда использовать

- Метрики во времени: задержка, ошибки, активные пользователи, где важен **наклон** и пересечения линий.
- Несколько серий на одних осях — различайте `stroke`, `strokeDasharray`, `strokeWidth`.
- Sparkline и мини-графики в таблицах (`dot={false}`, скрытые оси).

Без линий, только столбцы — BarChart; с заливкой под кривой — AreaChart.

## Anatomy

```tsx
<LineChart data={points} className='h-64 w-full'>
  <LineChart.Grid vertical={false} />
  <LineChart.XAxis dataKey='hour' />
  <LineChart.YAxis width={30} />
  <LineChart.Line type='monotone' dataKey='p95' stroke='var(--color-chart-1)' strokeWidth={2} />
  <LineChart.Tooltip content={<LineChart.TooltipContent />} />
</LineChart>
```

Корень: `mosuk-line-chart`. Слот серии — `LineChart.Line` (Recharts `Line`).

## Usage

1. `data` + `className` с высотой на корне.
2. Каждая серия — отдельный `<LineChart.Line dataKey='...' />`.
3. `type='monotone'` сглаживает углы; для ступеней — `type='step'`.
4. Точки: `dot={true|false|object}`, `activeDot` для hover.
5. `TooltipContent` поддерживает `labelFormatter` / `valueFormatter` для единиц измерения.

## Examples

### Одна метрика

```tsx
'use client';

import { LineChart } from '@mosuk/ui/components/LineChart';

const LATENCY_MS = [
  { hour: '08', p95: 55 },
  { hour: '12', p95: 61 },
  { hour: '16', p95: 48 },
];

export default function Latency() {
  return (
    <LineChart data={LATENCY_MS} className='h-64 w-full'>
      <LineChart.Grid vertical={false} />
      <LineChart.XAxis dataKey='hour' />
      <LineChart.YAxis width={30} />
      <LineChart.Line type='monotone' dataKey='p95' stroke='var(--color-chart-1)' strokeWidth={2} dot={false} />
      <LineChart.Tooltip content={<LineChart.TooltipContent />} />
    </LineChart>
  );
}
```

### Две серии и штрих

```tsx
<LineChart data={CPU_MEM} className='h-64 w-full'>
  <LineChart.XAxis dataKey='t' />
  <LineChart.YAxis width={30} />
  <LineChart.Line dataKey='cpu' stroke='var(--color-chart-2)' strokeWidth={2} />
  <LineChart.Line dataKey='mem' stroke='var(--color-chart-4)' strokeDasharray='4 4' />
  <LineChart.Tooltip content={<LineChart.TooltipContent />} />
</LineChart>
```

### План и факт

```tsx
<LineChart data={PLAN_FACT} className='h-64 w-full'>
  <LineChart.Line dataKey='plan' stroke='var(--color-chart-3)' strokeDasharray='6 4' />
  <LineChart.Line dataKey='fact' stroke='var(--color-chart-1)' strokeWidth={2} />
  <LineChart.Tooltip content={<LineChart.TooltipContent valueFormatter={(v) => `${v} шт`} />} />
</LineChart>
```

## Styling

| Проп | Где | Эффект |
| --- | --- | --- |
| `stroke`, `strokeWidth`, `strokeDasharray` | `Line` | Вид линии |
| `dot`, `activeDot` | `Line` | Маркеры точек |
| `className` | корень | `h-*`, ширина |
| `isHidden` | оси | Мини-графики |

### CSS-переменные (`.lineChart`)

| Переменная | Назначение |
| --- | --- |
| `--line-chart-tick` | Подписи осей |
| `--line-chart-grid` | Сетка |
| `--line-chart-cursor` | **Штриховая** линия курсора (dasharray 4 4) |
| `--line-chart-dot-stroke` | Обводка active dot |

В отличие от BarChart, курсор — stroke без заливки. В отличие от AreaChart, нет заливки серии по умолчанию — только `stroke` на `Line`.

Классы: `mosuk-line-chart`, `group/line-chart`. Container query `line-chart`.

## API

### LineChart

| Prop | По умолчанию | Описание |
| --- | --- | --- |
| `data` | — | Массив точек |
| `margin` | 8/8/0/0 | Отступы chart |
| `className` | — | Размер |
| `children` | — | Grid, оси, Line, Tooltip |

### LineChart.Line

| Prop | Описание |
| --- | --- |
| `dataKey` | Ключ серии |
| `type` | `monotone`, `linear`, `step`, … |
| `stroke` | Цвет линии |
| `strokeWidth`, `strokeDasharray` | Толщина и пунктир |
| `dot`, `activeDot`, `connectNulls` | Точки и разрывы |
| … | Recharts `Line` |

### LineChart.XAxis / YAxis / Grid / Tooltip / TooltipContent

`isHidden` на осях; `vertical` на Grid; `TooltipContent` — `indicator`, `isHeaderHidden`, форматтеры.

## Accessibility

- Линии, отличающиеся только цветом, плохо воспринимаются при дальтонизме — комбинируйте **штрих** и **легенду**.
- Форматтер значений в tooltip помогает озвучить единицы (`мс`, `%`) в паре с видимым summary.
- Для графиков в таблицах добавьте `aria-label` на корень с названием колонки.
- Отключайте анимацию линии при `prefers-reduced-motion` через `isAnimationActive={false}`.

## Anti-patterns

### Плохо

```tsx
<LineChart data={data}>
  <LineChart.Line dataKey='a' />
  <LineChart.Line dataKey='b' />
</LineChart>
// Нет stroke — линии могут совпасть с дефолтами Recharts

<LineChart.YAxis hide />
// Используйте isHidden
```

### Хорошо

```tsx
<LineChart data={data} className='h-64 w-full' aria-label='P95 задержка по часам'>
  <LineChart.YAxis width={36} />
  <LineChart.Line dataKey='p95' stroke='var(--color-chart-1)' strokeWidth={2} dot={false} />
  <LineChart.Tooltip content={<LineChart.TooltipContent valueFormatter={(v) => `${v} ms`} />} />
</LineChart>
```

## Связанные компоненты

| Компонент | Когда |
| --- | --- |
| `AreaChart` | Нужна заливка под кривой |
| `ChartLegend` | Более двух серий |
| `ComposedChart` | Линия + столбцы |

## Поведение серии Line

| Проп | Заметка |
| --- | --- |
| `connectNulls` | Соединять разрывы при `null` в data |
| `isAnimationActive` | Отключить анимацию для reduced motion |
| `activeDot` | Обводка active dot — `--line-chart-dot-stroke` |
| `strokeLinecap` | `round` для мягких концов в sparkline |

Несколько `Line` с одинаковым `dataKey` не используйте — дублирует серию в tooltip.

## margin и tick

Узкие KPI-виджеты: `margin={{ top: 4, right: 4, bottom: 0, left: 0 }}` и `YAxis isHidden`. Длинные подписи X — `XAxis interval={0}` angle Recharts или сокращайте labels в data.
## Типичные ошибки интеграции (LineChart)

- Импорт только из `@mosuk/ui/components/LineChart` (PascalCase), не из legacy kebab в новом коде.
- Клиентский boundary: графики и legend/tooltip с интерактивом — директива `'use client'` в примере приложения.
- Не задавайте высоту только на родителе без `h-full` на chart host, если родитель flex без flex-1.

## Демо в kit

См. `packages/react/src/components/LineChart/demo/*.md` — fence с `@mosuk/ui/...` для docs-сайта и MCP после сборки.

## Reference: слоты LineChart

| Слот | Recharts примитив |
| --- | --- |
| `LineChart` | LineChart |
| `LineChart.Line` | Line |
| `LineChart.XAxis` | XAxis |
| `LineChart.YAxis` | YAxis |
| `LineChart.Grid` | CartesianGrid |
| `LineChart.Tooltip` | Tooltip |

`isHidden` на осях реализован kit-адаптером (`adapt-axis-children`), не передавайте Recharts `hide`.

## Сборка документации

После изменения `demo/*.md` и этого файла запустите pipeline docs-сборки пакета, чтобы MCP `get_component_docs` подтянул актуальный Example.
Сайт: секции Styling и Accessibility в TOC страницы.
MCP slug: `line-chart`.
