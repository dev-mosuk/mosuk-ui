# PieChart

Круговая диаграмма и donut для долей от целого. **Данные передаются в `PieChart.Pie`**, не на корень; цвет сегментов — через `PieChart.Cell`.

```tsx
import { PieChart } from '@mosuk/ui/components/PieChart';
```

Legacy (deprecated): `@mosuk/ui/components/pie-chart`.

## Когда использовать

- 2–7 категорий, сумма частей ≈ 100% (доля рынка, статусы, тарифы).
- Donut с центральной метрикой (`innerRadius` + `PieChart.Label`).
- Не для точного сравнения близких углов — лучше BarChart.

## Anatomy

```tsx
<PieChart className='h-72 w-full max-w-sm'>
  <PieChart.Pie data={segments} dataKey='value' nameKey='name' outerRadius='80%'>
  {segments.map((_, i) => (
    <PieChart.Cell key={i} fill={`var(--color-chart-${i + 1})`} />
  ))}
  </PieChart.Pie>
  <PieChart.Label position='center' value='68%' />
  <PieChart.Tooltip content={<PieChart.TooltipContent />} />
</PieChart>
```

| Слот | Роль |
| --- | --- |
| `PieChart` | Оболочка `mosuk-pie-chart`, без `data` |
| `Pie` | Recharts Pie + `data`, `dataKey`, радиусы |
| `Cell` | Цвет каждого сегмента |
| `Label` | Текст в центре / на секторе |
| `Tooltip` / `TooltipContent` | Подсказка |

## Usage

1. Задайте размер корню (`h-72`, часто `max-w-sm` для квадратного aspect).
2. `data` на `<PieChart.Pie data={...} dataKey='value' nameKey='name' />`.
3. Дочерние `Cell` по числу строк или `map`.
4. Donut: `innerRadius`, `outerRadius` в процентах или пикселях.
5. Подписи сегментов: проп `label` на Pie или внешняя `ChartLegend`.

## Examples

### Классическая круговая

```tsx
'use client';

import { PieChart } from '@mosuk/ui/components/PieChart';

const CHANNEL_MIX = [
  { name: 'Organic', value: 45 },
  { name: 'Paid', value: 30 },
  { name: 'Referral', value: 25 },
];

export default function ChannelPie() {
  return (
    <PieChart className='mx-auto h-72 w-full max-w-sm'>
      <PieChart.Pie data={CHANNEL_MIX} dataKey='value' nameKey='name' cx='50%' cy='50%' outerRadius='80%'>
        <PieChart.Cell fill='var(--color-chart-1)' />
        <PieChart.Cell fill='var(--color-chart-2)' />
        <PieChart.Cell fill='var(--color-chart-4)' />
      </PieChart.Pie>
      <PieChart.Tooltip content={<PieChart.TooltipContent />} />
    </PieChart>
  );
}
```

### Donut с центром

```tsx
<PieChart className='h-72 w-full max-w-xs'>
  <PieChart.Pie data={SHARE} dataKey='value' innerRadius='60%' outerRadius='85%'>
    <PieChart.Cell fill='var(--color-chart-2)' />
    <PieChart.Cell fill='var(--color-zinc-200)' />
  </PieChart.Pie>
  <PieChart.Label position='center' value='68%' />
</PieChart>
```

### С легендой

```tsx
<ChartLegend>
  <ChartLegend.Item>
    <ChartLegend.Indicator tone='1' />
    <ChartLegend.Label>Organic</ChartLegend.Label>
  </ChartLegend.Item>
</ChartLegend>
```

## Styling

| Проп | Где | Эффект |
| --- | --- | --- |
| `className` | корень | Высота и max-width |
| `fill` | `Cell` | Цвет сектора |
| `innerRadius`, `outerRadius`, `paddingAngle` | `Pie` | Форма donut |
| `label` | `Pie` | Подписи Recharts на секторах |

### CSS-переменные `.pieChart`

| Переменная | Назначение |
| --- | --- |
| `--pie-chart-label` | Текст `.recharts-pie-label-text` |
| `--pie-chart-label-line` | Линии-выноски |
| `--pie-chart-center` | `.recharts-label` в центре |

Курсор tooltip скрыт (`display: none` на `.recharts-tooltip-cursor`). Корень: `mosuk-pie-chart`.

### data-*

Kit не ставит `data-*` на корне PieChart.

## API

### PieChart (корень)

| Prop | Описание |
| --- | --- |
| `className` | Размер контейнера |
| `children` | `Pie`, `Label`, `Tooltip` |
| … | `HTMLAttributes<HTMLDivElement>` |

**Нет `data` на корне** — только на `Pie`.

### PieChart.Pie

| Prop | Описание |
| --- | --- |
| `data` | Массив сегментов |
| `dataKey` | Числовое поле |
| `nameKey` | Подпись в tooltip |
| `cx`, `cy`, `innerRadius`, `outerRadius` | Геометрия |
| `label`, `labelLine` | Подписи |
| … | Recharts `Pie` |

### PieChart.Cell / Label / Tooltip / TooltipContent

| Слот | Ключевое |
| --- | --- |
| `Cell` | `fill` |
| `Label` | Recharts `Label` (`position`, `value`, …) |
| `TooltipContent` | `indicator`, `isHeaderHidden`, форматтеры |

## Accessibility

- Круговые диаграммы **плохо читаются** скринридерами — обязательна `ChartLegend` или таблица с теми же числами.
- Не используйте более 5–6 сегментов без группировки «Other».
- Центральный `Label` в donut дублируйте в видимом заголовке карточки.
- Контраст сегментов: не полагайтесь на пастельные соседние `chart-N` без подписей.

## Anti-patterns

### Плохо

```tsx
<PieChart data={rows}>…</PieChart>
// data на корне игнорируется API

<PieChart.Pie dataKey='v' />
// Нет data и Cell — один цвет
```

### Хорошо

```tsx
<PieChart className='h-72 max-w-sm' aria-label='Доля каналов трафика'>
  <PieChart.Pie data={CHANNEL_MIX} dataKey='value' nameKey='name' outerRadius='80%'>
    {CHANNEL_MIX.map((_, i) => (
      <PieChart.Cell key={i} fill={`var(--color-chart-${i + 1})`} />
    ))}
  </PieChart.Pie>
  <PieChart.Tooltip content={<PieChart.TooltipContent />} />
</PieChart>
```
## Связанные компоненты

| Компонент | Роль |
| --- | --- |
| `ChartLegend` | a11y вместо мелких label на секторах |
| `RadialChart` | Прогресс, не доли |

## Pie: подписи

`label` на `Pie` включает подписи секторов (`--pie-chart-label`). `PieChart.Label` — центр donut. `paddingAngle` — зазоры в donut.

## Несколько колец

Два `PieChart.Pie` с разными радиусами в одном корне для nested chart.

## Типичные ошибки интеграции (PieChart)

- Импорт только из `@mosuk/ui/components/PieChart` (PascalCase), не из legacy kebab в новом коде.
- Клиентский boundary: графики и legend/tooltip с интерактивом — директива `'use client'` в примере приложения.
- Не задавайте высоту только на родителе без `h-full` на chart host, если родитель flex без flex-1.

## Демо в kit

См. `packages/react/src/components/PieChart/demo/*.md` — fence с `@mosuk/ui/...` для docs-сайта и MCP после сборки.

## Reference: data flow PieChart

Данные не поднимаются на корень — только `PieChart.Pie data={…}`. Несколько pie в одном корне = несколько независимых `Pie` children с собственными data массивами.

## Сборка документации

После изменения `demo/*.md` и этого файла запустите pipeline docs-сборки пакета, чтобы MCP `get_component_docs` подтянул актуальный Example.

## Чеклист перед продом

1. Есть `className` с высотой (или квадрат для polar/radial).
2. Цвета серий из `--color-chart-*` или осмысленные fill/stroke.
3. Tooltip или текстовый дубликат данных.
4. Легенда / заголовок для a11y.
5. Legacy kebab import не используется в новом коде.
