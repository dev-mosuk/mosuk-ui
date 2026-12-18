# RadarChart

«Паутинка» для сравнения нескольких метрик по осям от центра. Подходит для профилей качества, бенчмарков и сравнения двух сущностей по одним критериям.

```tsx
import { RadarChart } from '@mosuk/ui/components/RadarChart';
```

Legacy (deprecated): `@mosuk/ui/components/radar-chart`.

## Когда использовать

- 3–8 **именованных осей** с сопоставимой шкалой (0–100, баллы).
- Наложение 2–3 серий `Radar` для сравнения команд или периодов.
- Не для временных рядов и не для долей — там Line/Bar/Pie.

## Anatomy

```tsx
<RadarChart data={rows} className='h-80 w-full max-w-md'>
  <RadarChart.Grid />
  <RadarChart.AngleAxis dataKey='skill' />
  <RadarChart.RadiusAxis domain={[0, 100]} />
  <RadarChart.Radar dataKey='score' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' fillOpacity={0.2} />
  <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
</RadarChart>
```

| Слот | Роль |
| --- | --- |
| `Grid` | PolarGrid |
| `AngleAxis` | Подписи вершин |
| `RadiusAxis` | Числовая шкала (опционально) |
| `Radar` | Полигон серии |

## Usage

1. `data` на корне — каждая строка одна точка на всех осях (`dataKey` на Radar — число).
2. `AngleAxis dataKey` — поле с названием оси.
3. Несколько серий — несколько `Radar` с разными `dataKey` и `name` для tooltip.
4. `fillOpacity` 0.15–0.35 чтобы полигоны не перекрывали друг друга.
5. Размер: квадратный контейнер `max-w-md` + `h-80`.

## Examples

### Две серии

```tsx
'use client';

import { RadarChart } from '@mosuk/ui/components/RadarChart';

const SKILLS = [
  { skill: 'Speed', a: 78, b: 62 },
  { skill: 'Quality', a: 85, b: 80 },
];

export default function CompareTeams() {
  return (
    <RadarChart data={SKILLS} className='h-80 w-full max-w-md'>
      <RadarChart.Grid />
      <RadarChart.AngleAxis dataKey='skill' />
      <RadarChart.Radar name='A' dataKey='a' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' fillOpacity={0.2} />
      <RadarChart.Radar name='B' dataKey='b' stroke='var(--color-chart-3)' fill='var(--color-chart-3)' fillOpacity={0.15} />
      <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
    </RadarChart>
  );
}
```

### С RadiusAxis

```tsx
<RadarChart data={METRICS} className='h-80 w-full'>
  <RadarChart.Grid />
  <RadarChart.AngleAxis dataKey='k' />
  <RadarChart.RadiusAxis domain={[0, 100]} />
  <RadarChart.Radar dataKey='score' stroke='var(--color-chart-4)' fill='var(--color-chart-4)' fillOpacity={0.25} />
</RadarChart>
```

### Только точки

```tsx
<RadarChart.Radar dataKey='v' stroke='var(--color-chart-2)' fill='transparent' dot />
```

## Styling

| Проп | Где | Эффект |
| --- | --- | --- |
| `stroke`, `fill`, `fillOpacity` | `Radar` | Контур и заливка полигона |
| `dot` | `Radar` | Маркеры вершин |
| `domain` | `RadiusAxis` | Масштаб шкалы |

### CSS-переменные `.radarChart`

| Переменная | Назначение |
| --- | --- |
| `--radar-chart-tick` | Подписи angle и radius осей |
| `--radar-chart-grid` | Концентрические и радиальные линии сетки |

Курсор tooltip скрыт. Корень: `mosuk-radar-chart`.

## API

### RadarChart

| Prop | Описание |
| --- | --- |
| `data` | Массив записей (ось + значения серий) |
| `className` | Размер (часто квадрат) |
| `children` | Grid, оси, Radar, Tooltip |

### RadarChart.AngleAxis

| Prop | Описание |
| --- | --- |
| `dataKey` | Поле названия оси |
| … | Recharts PolarAngleAxis |

### RadarChart.RadiusAxis

| Prop | Описание |
| --- | --- |
| `domain` | `[min, max]` шкалы |
| `angle` | Поворот оси |
| … | Recharts PolarRadiusAxis |

### RadarChart.Radar

| Prop | Описание |
| --- | --- |
| `dataKey` | Числовое поле |
| `name` | Имя в tooltip |
| `stroke`, `fill`, `fillOpacity`, `dot` | Вид серии |
| … | Recharts Radar |

### Tooltip / TooltipContent

Как у cartesian charts.

## Accessibility

- Полигон не озвучивается — приложите **таблицу** критериев и значений или текстовое сравнение.
- При двух сериях — легенда с именами и цветом/штрихом.
- Мелкие подписи на AngleAxis проверьте на контраст (`--radar-chart-tick`).

## Anti-patterns

### Плохо

```tsx
<RadarChart data={d}>
  <RadarChart.Radar dataKey='x' />
</RadarChart>
// Нет AngleAxis dataKey — оси без подписей

<RadarChart.Radar fillOpacity={0.8} />
<RadarChart.Radar fillOpacity={0.8} />
// Нечитаемое наложение
```

### Хорошо

```tsx
<RadarChart data={SKILLS} className='h-80 max-w-md' aria-label='Сравнение команд по навыкам'>
  <RadarChart.AngleAxis dataKey='skill' />
  <RadarChart.Radar name='Team A' dataKey='a' fillOpacity={0.2} stroke='var(--color-chart-1)' fill='var(--color-chart-1)' />
  <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
</RadarChart>
```
## Связанные компоненты

`ChartLegend` для `Radar name`. `RadiusAxis domain={[0,100]}` фиксирует шкалу при сравнении.

## Grid и tooltip

`RadarChart.Grid` → PolarGrid, цвет `--radar-chart-grid`. Курсор tooltip скрыт в CSS; дублируйте данные таблицей для keyboard.

## Типичные ошибки интеграции (RadarChart)

- Импорт только из `@mosuk/ui/components/RadarChart` (PascalCase), не из legacy kebab в новом коде.
- Клиентский boundary: графики и legend/tooltip с интерактивом — директива `'use client'` в примере приложения.
- Не задавайте высоту только на родителе без `h-full` на chart host, если родитель flex без flex-1.

## Демо в kit

См. `packages/react/src/components/RadarChart/demo/*.md` — fence с `@mosuk/ui/...` для docs-сайта и MCP после сборки.

## Polar axis cheat sheet

| Слот | dataKey на AngleAxis | dataKey на Radar |
| --- | --- | --- |
| Одна серия | имя оси | число |
| Две серии | имя оси | поля `a`, `b` в той же строке |

`name` на `Radar` попадает в tooltip и должно совпадать с легендой.

## Reference: слоты RadarChart

| Слот | Recharts |
| --- | --- |
| `AngleAxis` | PolarAngleAxis |
| `RadiusAxis` | PolarRadiusAxis |
| `Radar` | Radar |
| `Grid` | PolarGrid |

Корневой `data` — все `Radar` series читают один массив строк.

## Сборка документации

После изменения `demo/*.md` и этого файла запустите pipeline docs-сборки пакета, чтобы MCP `get_component_docs` подтянул актуальный Example.

## Чеклист перед продом

1. Есть `className` с высотой (или квадрат для polar/radial).
2. Цвета серий из `--color-chart-*` или осмысленные fill/stroke.
3. Tooltip или текстовый дубликат данных.
4. Легенда / заголовок для a11y.
5. Legacy kebab import не используется в новом коде.
