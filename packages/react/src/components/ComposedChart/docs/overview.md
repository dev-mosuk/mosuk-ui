# ComposedChart

Cartesian-график, на котором можно совместить **Bar**, **Line** и **Area** с общими осями. Подходит для метрик в разных единицах через `yAxisId` и `orientation`.

```tsx
import { ComposedChart } from '@mosuk/ui/components/ComposedChart';
```

Legacy (deprecated): `@mosuk/ui/components/composed-chart`.

## Когда использовать

- Столбцы + линия тренда (объём и конверсия, заказы и выручка).
- Заливка факт + пунктир прогноз (`Area` + `Line`).
- Стек баров + линия процента поверх.

Одна метрика одного типа — проще LineChart или BarChart.

## Anatomy

```tsx
<ComposedChart data={rows} className='h-64 w-full'>
  <ComposedChart.Grid vertical={false} />
  <ComposedChart.XAxis dataKey='day' />
  <ComposedChart.YAxis yAxisId='left' width={30} />
  <ComposedChart.YAxis yAxisId='right' orientation='right' width={36} />
  <ComposedChart.Bar yAxisId='left' dataKey='orders' fill='var(--color-chart-2)' />
  <ComposedChart.Line yAxisId='right' dataKey='revenue' stroke='var(--color-chart-1)' />
  <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
</ComposedChart>
```

Слоты: `Bar`, `Line`, `Area`, `XAxis`, `YAxis`, `Grid`, `Tooltip`, `TooltipContent`.

## Usage

1. `data` на корне, высота в `className`.
2. Каждая серия указывает `dataKey` и при необходимости `yAxisId`.
3. Вторая ось: второй `YAxis` с `orientation='right'` и тот же `yAxisId` на серии.
4. Не смешивайте несовместимые `stackId` на Bar и Line без понимания масштаба.
5. Tooltip агрегирует все активные серии в точке.

## Examples

### Bar и Line на разных осях

```tsx
'use client';

import { ComposedChart } from '@mosuk/ui/components/ComposedChart';

const MIXED = [
  { day: 'Mon', orders: 120, revenue: 2400 },
  { day: 'Tue', orders: 98, revenue: 2100 },
];

export default function OrdersRevenue() {
  return (
    <ComposedChart data={MIXED} className='h-64 w-full'>
      <ComposedChart.XAxis dataKey='day' />
      <ComposedChart.YAxis yAxisId='left' width={30} />
      <ComposedChart.YAxis yAxisId='right' orientation='right' width={40} />
      <ComposedChart.Bar yAxisId='left' dataKey='orders' fill='var(--color-chart-2)' />
      <ComposedChart.Line yAxisId='right' dataKey='revenue' stroke='var(--color-chart-1)' strokeWidth={2} />
      <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
    </ComposedChart>
  );
}
```

### Area и линия прогноза

```tsx
<ComposedChart data={TREND} className='h-64 w-full'>
  <ComposedChart.Area dataKey='base' fill='var(--color-chart-3)' fillOpacity={0.2} stroke='var(--color-chart-3)' />
  <ComposedChart.Line dataKey='forecast' stroke='var(--color-chart-1)' strokeDasharray='5 3' />
  <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
</ComposedChart>
```

### Стек + линия

```tsx
<ComposedChart data={STACK_LINE} className='h-64 w-full'>
  <ComposedChart.Bar stackId='s' dataKey='a' fill='var(--color-chart-1)' />
  <ComposedChart.Bar stackId='s' dataKey='b' fill='var(--color-chart-4)' />
  <ComposedChart.Line dataKey='rate' stroke='var(--color-chart-2)' />
  <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
</ComposedChart>
```

## Styling

| Проп | Где | Эффект |
| --- | --- | --- |
| `fill`, `barSize`, `radius` | `Bar` | Столбцы |
| `stroke`, `fill`, `fillOpacity` | `Area` | Заливка |
| `stroke`, `strokeDasharray` | `Line` | Линии |
| `yAxisId`, `orientation` | `YAxis` + серии | Две шкалы |

### CSS-переменные `.composedChart`

| Переменная | Назначение |
| --- | --- |
| `--composed-chart-tick` | Подписи осей |
| `--composed-chart-grid` | Сетка |
| `--composed-chart-cursor` | Штриховой курсор (как LineChart) |
| `--composed-chart-dot-stroke` | Active dot на линиях |

Класс корня: `mosuk-composed-chart`, `group/composed-chart`.

## API

### ComposedChart

| Prop | По умолчанию | Описание |
| --- | --- | --- |
| `data` | — | Общий массив |
| `margin` | 8/8/0/0 | Отступы |
| `className` | — | Размер |
| `children` | — | Все слоты |

### ComposedChart.Bar / Line / Area

| Слот | Ключевые пропы |
| --- | --- |
| `Bar` | `dataKey`, `yAxisId`, `stackId`, `fill`, Recharts Bar |
| `Line` | `dataKey`, `yAxisId`, `stroke`, `type`, Recharts Line |
| `Area` | `dataKey`, `yAxisId`, `stackId`, `fill`, Recharts Area |

### ComposedChart.YAxis

| Prop | Описание |
| --- | --- |
| `yAxisId` | Связь с серией (`'left'`, `'right'`, …) |
| `orientation` | `'left'` \| `'right'` |
| `width`, `isHidden` | Kit-обёртка |

### Grid / XAxis / Tooltip / TooltipContent

Как у LineChart: `isHidden`, форматтеры tooltip.

## Accessibility

- Две оси Y — поясните в заголовке, **какая единица** у левой и правой шкалы; tooltip не заменяет подписи осей.
- Комбинация bar + line: легенда с именами и типом (столбец/линия).
- Для линии процента на стеке баров добавьте текстовый итог для screen reader.

## Anti-patterns

### Плохо

```tsx
<ComposedChart data={d}>
  <ComposedChart.Bar dataKey='orders' />
  <ComposedChart.Line dataKey='revenue' />
</ComposedChart>
// Разные масштабы на одной оси без yAxisId

<ComposedChart.Area dataKey='x' />
<ComposedChart.Bar dataKey='x' stackId='1' />
// Дублирование dataKey без смысла
```

### Хорошо

```tsx
<ComposedChart data={MIXED} className='h-64 w-full' aria-label='Заказы и выручка'>
  <ComposedChart.YAxis yAxisId='left' width={30} />
  <ComposedChart.YAxis yAxisId='right' orientation='right' width={40} />
  <ComposedChart.Bar yAxisId='left' dataKey='orders' fill='var(--color-chart-2)' />
  <ComposedChart.Line yAxisId='right' dataKey='revenue' stroke='var(--color-chart-1)' />
  <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
</ComposedChart>
```
## Связанные компоненты

`ChartLegend` при смешении `Bar` и `Line`. `ChartTooltip.Content` — единый `valueFormatter` для разных типов серий.

## yAxisId — шпаргалка

| yAxisId | Ось | Типичная серия |
| --- | --- | --- |
| `left` | слева | counts |
| `right` | `orientation='right'` | revenue, % |

## Порядок children

Первым объявите `Area`/`Bar`, затем `Line`, если линия должна быть сверху. Курсор tooltip — штриховой `--composed-chart-cursor`.

## Типичные ошибки интеграции (ComposedChart)

- Импорт только из `@mosuk/ui/components/ComposedChart` (PascalCase), не из legacy kebab в новом коде.
- Клиентский boundary: графики и legend/tooltip с интерактивом — директива `'use client'` в примере приложения.
- Не задавайте высоту только на родителе без `h-full` на chart host, если родитель flex без flex-1.

## Демо в kit

См. `packages/react/src/components/ComposedChart/demo/*.md` — fence с `@mosuk/ui/...` для docs-сайта и MCP после сборки.

## Reference: уникальные слоты ComposedChart

В отличие от LineChart, дополнительно: `ComposedChart.Bar`, `ComposedChart.Area`. Каждый тип серии пробрасывает props соответствующего Recharts примитива без kit rename кроме осей.

## Сборка документации

После изменения `demo/*.md` и этого файла запустите pipeline docs-сборки пакета, чтобы MCP `get_component_docs` подтянул актуальный Example.

## Чеклист перед продом

1. Есть `className` с высотой (или квадрат для polar/radial).
2. Цвета серий из `--color-chart-*` или осмысленные fill/stroke.
3. Tooltip или текстовый дубликат данных.
4. Легенда / заголовок для a11y.
5. Legacy kebab import не используется в новом коде.
- Проверены контраст tick/label в light и dark theme.
- Reduced motion: отключена лишняя анимация Recharts при необходимости.
Документация актуальна для ветки kit в `packages/react`.
См. also `docs/src/app/components/ComposedChart` на сайте.
Примеры на docs-сайте используют `readKitDemoFence`.
