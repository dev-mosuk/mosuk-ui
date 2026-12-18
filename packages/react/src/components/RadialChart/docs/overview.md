# RadialChart

Кольцевые и дуговые диаграммы на базе Recharts `RadialBarChart`: прогресс-кольца, gauge и сегментированные дуги. Геометрия задаётся **на корне** (`innerRadius`, `outerRadius`, `startAngle`, `endAngle`).

```tsx
import { RadialChart } from '@mosuk/ui/components/RadialChart';
```

Legacy (deprecated): `@mosuk/ui/components/radial-chart`.

## Когда использовать

- **Прогресс** одной метрики (заполнение кольца 0–100%).
- Полукруглый **gauge** (`startAngle` / `endAngle`).
- Несколько сегментов одной дуги через `Cell`.

Не путать с PieChart (угловые доли категорий) и RadarChart (много осей).

## Anatomy

```tsx
<RadialChart
  data={[{ value: 72 }]}
  innerRadius='70%'
  outerRadius='100%'
  startAngle={90}
  endAngle={-270}
  className='h-48 w-48'
>
  <RadialChart.Bar dataKey='value' background cornerRadius={8} />
  <RadialChart.Tooltip content={<RadialChart.TooltipContent />} />
</RadialChart>
```

| Слот | Роль |
| --- | --- |
| `RadialChart` | Радиусы, углы, `data`, `barSize` |
| `Bar` | RadialBar серия |
| `Cell` | Цвет сегмента |
| `AngleAxis` | Шкала для gauge |

## Usage

1. `data` на корне — массив строк с полем `dataKey` бара.
2. Кольцо: `startAngle={90}` `endAngle={-270}` для полного круга по часовой.
3. `background` на `Bar` включает дорожку (`--radial-chart-track`).
4. `cornerRadius` скругляет концы дуги.
5. Gauge: урезанные углы + `AngleAxis domain={[0, 100]}`.

## Examples

### Прогресс-кольцо

```tsx
'use client';

import { RadialChart } from '@mosuk/ui/components/RadialChart';

const PROGRESS = [{ name: 'Storage', value: 72 }];

export default function StorageRing() {
  return (
    <RadialChart
      data={PROGRESS}
      innerRadius='70%'
      outerRadius='100%'
      startAngle={90}
      endAngle={-270}
      className='h-48 w-48'
    >
      <RadialChart.Bar dataKey='value' background cornerRadius={8} fill='var(--color-chart-2)' />
    </RadialChart>
  );
}
```

### Gauge

```tsx
<RadialChart data={GAUGE} innerRadius='72%' outerRadius='100%' startAngle={180} endAngle={0} barSize={12} className='h-40 w-64'>
  <RadialChart.AngleAxis type='number' domain={[0, 100]} tick={false} />
  <RadialChart.Bar dataKey='usage' fill='var(--color-chart-1)' background />
</RadialChart>
```

### Сегменты Cell

```tsx
<RadialChart.Bar dataKey='value' background>
  {STEPS.map((row) => (
    <RadialChart.Cell key={row.step} fill={row.fill} />
  ))}
</RadialChart.Bar>
```

## Styling

| Проп | Где | Эффект |
| --- | --- | --- |
| `innerRadius`, `outerRadius` | корень | Толщина кольца |
| `startAngle`, `endAngle` | корень | Длина дуги |
| `barSize` | корень | Толщина radial bar |
| `fill`, `cornerRadius`, `background` | `Bar` | Цвет, скругление, дорожка |
| `fill` | `Cell` | Цвет сегмента |

### CSS-переменные

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--radial-chart-track` | `:root` / dark в `styles.module.css` | Фон `.recharts-radial-bar-background-sector` |

Корень: `mosuk-radial-chart`. Курсор tooltip скрыт.

## API

### RadialChart (корень)

| Prop | Описание |
| --- | --- |
| `data` | Данные баров |
| `innerRadius`, `outerRadius` | Радиусы |
| `startAngle`, `endAngle` | Углы дуги (градусы) |
| `barSize` | Толщина |
| `className` | Размер (часто квадрат `h-48 w-48`) |
| `children` | Bar, AngleAxis, Tooltip |

### RadialChart.Bar

| Prop | Описание |
| --- | --- |
| `dataKey` | Поле значения |
| `background` | Показать дорожку |
| `cornerRadius` | Скругление концов |
| … | Recharts RadialBar |

### RadialChart.Cell / AngleAxis / Tooltip

`Cell` — `fill`; `AngleAxis` — `domain`, `type`, `tick`; Tooltip как у других charts.

## Accessibility

- Кольцо прогресса: дублируйте **процент текстом** в центре или рядом (`aria-valuenow` на соседнем progress, если комбинируете с ProgressCircle).
- Gauge без подписей осей — добавьте видимую метку «64% CPU».
- Сегменты одной дуги поясните легендой.

## Anti-patterns

### Плохо

```tsx
<RadialChart data={d} className='w-full'>
  <RadialChart.Bar dataKey='v' />
</RadialChart>
// Нет высоты — кольцо схлопнуто

<RadialChart innerRadius='90%' outerRadius='100%' />
// Слишком тонкое кольцо для touch
```

### Хорошо

```tsx
<RadialChart data={PROGRESS} className='h-48 w-48' aria-label='Заполнение хранилища 72 процента'>
  <RadialChart.Bar dataKey='value' background cornerRadius={8} fill='var(--color-chart-2)' />
</RadialChart>
```

## Связанные компоненты

| Компонент | Отличие |
| --- | --- |
| `PieChart` | Угловые доли категорий, не progress |
| `ProgressCircle` | Семантический progress без Recharts |
| `ChartLegend` | Сегментированные дуги с подписями |

## Углы и полный круг

| startAngle | endAngle | Вид |
| --- | --- | --- |
| 90 | -270 | Полное кольцо по часовой |
| 180 | 0 | Полугоризонтальный gauge |
| 0 | 180 | Нижняя дуга |

Значения в градусах Recharts; data `value` интерпретируется относительно max в data или `AngleAxis domain`.

## Bar background

`background` на `RadialChart.Bar` рисует `.recharts-radial-bar-background-sector` с `fill: var(--radial-chart-track)`. Цвет активной дуги — `fill` на Bar или `Cell`.

## Размер

Кольцо визуально круглое, если `className` задаёт равные width/height. Прямоугольный контейнер исказит SVG — избегайте `w-full` без `max-w-*` и фиксированной высоты.
## Типичные ошибки интеграции (RadialChart)

- Импорт только из `@mosuk/ui/components/RadialChart` (PascalCase), не из legacy kebab в новом коде.
- Клиентский boundary: графики и legend/tooltip с интерактивом — директива `'use client'` в примере приложения.
- Не задавайте высоту только на родителе без `h-full` на chart host, если родитель flex без flex-1.

## Демо в kit

См. `packages/react/src/components/RadialChart/demo/*.md` — fence с `@mosuk/ui/...` для docs-сайта и MCP после сборки.

## Reference: пропы только на RadialChart

`innerRadius`, `outerRadius`, `startAngle`, `endAngle`, `barSize` — на корневом `RadialChart`, не на `Bar`. Это отличие от PieChart, где радиусы на `Pie`.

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
MCP slug: `radial-chart`.
