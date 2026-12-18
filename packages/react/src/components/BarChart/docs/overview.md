# BarChart

Столбчатая диаграмма для сравнения величин по категориям. Поддерживает вертикальные и горизонтальные бары (`layout`), стеки и группы через Recharts `Bar`.

```tsx
import { BarChart } from '@mosuk/ui/components/BarChart';
```

Legacy (deprecated): `@mosuk/ui/components/bar-chart`.

## Когда использовать

- Сравнение **дискретных категорий** (месяцы, регионы, продукты), где длина столбца важнее непрерывного тренда.
- Рейтинги и топ-N (часто с `layout='vertical'` для горизонтальных баров).
- Несколько серий: группировка (`stackId` разный) или стек (`stackId` общий).

Для тренда во времени с заливкой — AreaChart; для линий без столбцов — LineChart; для долей — PieChart.

## Anatomy

```tsx
<BarChart data={rows} layout='horizontal' className='h-64 w-full'>
  <BarChart.Grid vertical={false} />
  <BarChart.XAxis dataKey='month' />
  <BarChart.YAxis width={30} />
  <BarChart.Bar dataKey='sales' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
  <BarChart.Tooltip content={<BarChart.TooltipContent />} />
</BarChart>
```

| Слот | Назначение |
| --- | --- |
| `BarChart` | Корень `mosuk-bar-chart`, проброс `data`, `layout`, `margin` |
| `Bar` | Одна серия столбцов |
| `XAxis` / `YAxis` | `isHidden` вместо Recharts `hide` |
| `Grid` | Сетка; для horizontal bars часто `horizontal={false}` |
| `Tooltip` / `TooltipContent` | Подсказка в стиле ChartTooltip |

## Usage

1. `data` на корне — массив записей с ключами осей и серий.
2. `layout`: `'horizontal'` (столбцы вверх, ось X — категории) или `'vertical'` (бары вправо).
3. На `Bar` задайте `dataKey`, `fill`, опционально `radius`, `stackId`, `barSize`.
4. Высота/ширина — `className` на корне.
5. Для горизонтальных баров: `YAxis type='category' dataKey='...'`, `XAxis type='number'`.

## Examples

### Вертикальные столбцы

```tsx
'use client';

import { BarChart } from '@mosuk/ui/components/BarChart';

const SALES_BY_MONTH = [
  { month: 'Jan', sales: 186 },
  { month: 'Feb', sales: 205 },
  { month: 'Mar', sales: 237 },
];

export default function SalesBars() {
  return (
    <BarChart data={SALES_BY_MONTH} className='h-64 w-full'>
      <BarChart.Grid vertical={false} />
      <BarChart.XAxis dataKey='month' />
      <BarChart.YAxis width={30} />
      <BarChart.Bar dataKey='sales' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
      <BarChart.Tooltip content={<BarChart.TooltipContent />} />
    </BarChart>
  );
}
```

### Горизонтальный рейтинг

```tsx
const TOP_PAGES = [
  { page: '/pricing', views: 1240 },
  { page: '/docs', views: 980 },
];

<BarChart data={TOP_PAGES} layout='vertical' className='h-48 w-full'>
  <BarChart.Grid horizontal={false} />
  <BarChart.XAxis type='number' />
  <BarChart.YAxis type='category' dataKey='page' width={88} />
  <BarChart.Bar dataKey='views' fill='var(--color-chart-3)' />
  <BarChart.Tooltip content={<BarChart.TooltipContent />} />
</BarChart>
```

### Стек по регионам

```tsx
const REGIONS = [
  { quarter: 'Q1', emea: 40, apac: 28 },
  { quarter: 'Q2', emea: 45, apac: 32 },
];

<BarChart data={REGIONS} className='h-64 w-full'>
  <BarChart.XAxis dataKey='quarter' />
  <BarChart.YAxis width={30} />
  <BarChart.Bar stackId='r' dataKey='emea' fill='var(--color-chart-1)' />
  <BarChart.Bar stackId='r' dataKey='apac' fill='var(--color-chart-2)' />
  <BarChart.Tooltip content={<BarChart.TooltipContent />} />
</BarChart>
```

## Styling

### Пропсы оформления

| Проп | Где | Эффект |
| --- | --- | --- |
| `layout` | `BarChart` | `'horizontal'` \| `'vertical'` — ориентация баров |
| `className` | `BarChart` | Размер контейнера |
| `fill`, `radius`, `barSize` | `Bar` | Цвет, скругление углов, толщина |
| `vertical` / `horizontal` | `Grid` | Какие линии сетки видны |
| `width`, `type` | `YAxis` / `XAxis` | Категорийная ось для horizontal layout |

Корень: `mosuk-bar-chart`, `group/bar-chart`. Серии красятся пропом `fill` на `Bar`, не CSS-токенами chart root.

### CSS-переменные

Определены в `styles.module.css` для `.barChart`:

| Переменная | Использование |
| --- | --- |
| `--bar-chart-tick` | Подписи `.recharts-cartesian-axis-tick-value` |
| `--bar-chart-grid` | Штрихи сетки |
| `--bar-chart-cursor` | **Заливка** области под курсором tooltip (`fill`, не stroke) |

Тема dark переопределяет все три на корне `[data-theme='dark']`. Курсор бара — полупрозрачная заливка (mix black/white), в отличие от line/area charts со штриховой линией.

Container: `container: bar-chart / inline-size`.

### data-*

Kit не выставляет `data-*` на корне BarChart; tooltip — через ChartTooltip.

## API

### BarChart

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `data` | массив записей | — | Данные |
| `layout` | `'horizontal' \| 'vertical'` | `'horizontal'` | Ориентация |
| `margin` | object | top 8, right 8, bottom 0, left 0 | Отступы |
| `className` | string | — | Размер и layout |
| `children` | ReactNode | — | Слоты |

### BarChart.Bar

| Prop | Описание |
| --- | --- |
| `dataKey` | Поле значения |
| `stackId` | Стек или группа |
| `fill` | CSS-цвет столбца |
| `radius` | Скругление углов `[tl, tr, br, bl]` |
| … | Recharts `Bar` |

### BarChart.XAxis / YAxis

| Prop | Описание |
| --- | --- |
| `dataKey` | Поле категории (типично X при horizontal layout) |
| `type` | `'category' \| 'number'` — важно для vertical layout |
| `isHidden` | Скрыть ось |
| `width` | На YAxis — место под подписи |
| … | Recharts |

### BarChart.Grid / Tooltip / TooltipContent

Аналогично другим cartesian charts: `Grid` — Recharts + `vertical`; `Tooltip` — `content`; `TooltipContent` — индикатор, форматтеры.

## Accessibility

- Сообщайте **название метрики** в заголовке карточки; столбцы сами по себе не озвучиваются скринридером.
- Для горизонтальных баров с длинными подписями увеличьте `YAxis width`, чтобы текст не обрезался — это влияет на читаемость.
- Не кодируйте значение только цветом столбца: добавьте подписи оси или tooltip с числами.
- Tooltip-trigger через pointer: дублируйте итоги в видимом тексте для touch-устройств без hover.
- При анимации столбцов отключите её `isAnimationActive={false}` на `Bar`, если пользователь предпочитает reduced motion.

## Anti-patterns

### Плохо

```tsx
<BarChart data={data} layout='vertical'>
  <BarChart.XAxis dataKey='page' />
  <BarChart.Bar dataKey='views' />
</BarChart>
// Для vertical layout нужен YAxis category + XAxis number

<BarChart data={data}>
  <BarChart.Bar dataKey='x' fill='#3b82f6' />
  <BarChart.Bar dataKey='y' fill='#3b82f6' />
</BarChart>
// Одинаковый fill — серии неразличимы
```

### Хорошо

```tsx
<BarChart data={TOP_PAGES} layout='vertical' className='h-56 w-full' aria-label='Просмотры страниц'>
  <BarChart.XAxis type='number' />
  <BarChart.YAxis type='category' dataKey='page' width={96} />
  <BarChart.Bar dataKey='views' fill='var(--color-chart-3)' />
  <BarChart.Tooltip content={<BarChart.TooltipContent />} />
</BarChart>
```
## Связанные компоненты

| Компонент | Связь |
| --- | --- |
| `ChartTooltip` | Кастомный `content` вместо `BarChart.TooltipContent` |
| `ChartLegend` | Подписи для grouped/stacked серий |
| `ComposedChart` | Линия тренда поверх баров |

## Recharts: layout и оси

При `layout='vertical'` поменяйте типы осей: `XAxis type='number'`, `YAxis type='category' dataKey='…'`. Увеличьте `margin.left` для длинных подписей категорий.

## margin и responsive

Родитель обязан иметь высоту: `className='h-64 w-full'`. В grid-карточках — `min-h-64` на карточке и `h-full` на `BarChart`.
