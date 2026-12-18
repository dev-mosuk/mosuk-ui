# ChartLegend

Текстовая легенда к графикам: ряд `Item` с цветным маркером и подписью. Форма маркера (`dot` | `line`) задаётся на корне; тон палитры — на `Indicator`.

```tsx
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';
```

Legacy (deprecated): `@mosuk/ui/components/chart-legend`.

## Когда использовать

- Любой chart, где серии различаются цветом и нужна **дублирующая текстовая** расшифровка (a11y, печать).
- Под графиком или в шапке карточки KPI.
- С line charts — `indicator='line'` согласован с `ChartTooltip`.

Не интерактивная фильтрация серий (пока нет toggle-состояния) — только подписи.

## Anatomy

```tsx
<ChartLegend indicator='dot'>
  <ChartLegend.Item>
    <ChartLegend.Indicator tone='1' />
    <ChartLegend.Label>Выручка</ChartLegend.Label>
  </ChartLegend.Item>
</ChartLegend>
```

| Слот | Роль |
| --- | --- |
| `ChartLegend` | `data-indicator`, контекст формы |
| `Item` | flex-строка маркер + текст |
| `Indicator` | `data-tone`, `data-shape` |
| `Label` | Muted текст |
| `ENUMS.Tone` / `ENUMS.Indicator` | `'1'…'5'`, `dot`, `line` |

## Usage

1. `indicator` на корне наследуют все `Indicator` (`dot` по умолчанию).
2. `tone='1'…'5'` мапится на `--color-chart-N`.
3. Переопределение формы одного маркера: `data-shape` через отдельный класс не требуется — используйте корневой `indicator` или line/dot на уровне дизайна.
4. Размещайте рядом с тем графиком, цвета которого повторяете.

## Examples

### Точки

```tsx
'use client';

import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function RevenueLegend() {
  return (
    <ChartLegend>
      <ChartLegend.Item>
        <ChartLegend.Indicator tone='1' />
        <ChartLegend.Label>Выручка</ChartLegend.Label>
      </ChartLegend.Item>
      <ChartLegend.Item>
        <ChartLegend.Indicator tone='2' />
        <ChartLegend.Label>Маржа</ChartLegend.Label>
      </ChartLegend.Item>
    </ChartLegend>
  );
}
```

### Линии

```tsx
<ChartLegend indicator='line'>
  <ChartLegend.Item>
    <ChartLegend.Indicator tone='3' />
    <ChartLegend.Label>Факт</ChartLegend.Label>
  </ChartLegend.Item>
</ChartLegend>
```

### ENUMS

```tsx
<ChartLegend indicator={ChartLegend.ENUMS.Indicator.Dot}>
  <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart4} />
</ChartLegend>
```

## Styling

| Проп | Где | Эффект |
| --- | --- | --- |
| `indicator` | корень | `data-indicator='dot' \| 'line'` — размер маркера |
| `tone` | `Indicator` | `data-tone='1'…'5'` → `--chart-legend-swatch` |
| `className` | любой слот | layout, gap |

### data-*

| Атрибут | Элемент | Значение |
| --- | --- | --- |
| `data-indicator` | корень `.chartLegend` | `dot` \| `line` |
| `data-tone` | `.indicator` | `1`…`5` |
| `data-shape` | `.indicator` | копия `indicator` с контекста |

Классы: `mosuk-chart-legend`, `group/chart-legend`.

### CSS-переменные

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--chart-legend-muted` | `:root` / dark | Цвет `.label` |
| `--chart-legend-swatch` | по `data-tone` на indicator | Фон маркера |

На каждом tone: `--chart-legend-swatch: var(--color-chart-N)`.

## API

### ChartLegend

| Prop | По умолчанию | Описание |
| --- | --- | --- |
| `indicator` | `'dot'` | `ChartLegend.ENUMS.Indicator` или строка |
| `className` | — | flex wrap, gap |
| `children` | — | `Item` |

### ChartLegend.Item

| Prop | Описание |
| --- | --- |
| `children` | `Indicator` + `Label` |
| `className` | inline-flex gap |

### ChartLegend.Indicator

| Prop | По умолчанию | Описание |
| --- | --- | --- |
| `tone` | `'1'` | `ENUMS.Tone` или `'1'…'5'` |
| `className` | — | на span маркера |

### ChartLegend.Label

| Prop | Описание |
| --- | --- |
| `children` | Текст легенды |

## Accessibility

- Легенда — основной **текстовый** канал для имён серий; размещайте в порядке чтения до/после графика согласованно с tab order.
- `Label` уже приглушённый — не уменьшайте шрифт utility-классами ниже `text-xs`.
- Свяжите с графиком заголовком секции, если нет `aria-describedby`.

## Anti-patterns

### Плохо

```tsx
<ChartLegend>
  <span style={{ color: 'red' }}>Sales</span>
</ChartLegend>
// Не используйте произвольный markup вместо Item/Label

<ChartLegend.Indicator style={{ background: '#00f' }} />
// Обход палитры tone ломает согласованность с chart-N
```

### Хорошо

```tsx
<ChartLegend aria-label='Обозначения серий'>
  <ChartLegend.Item>
    <ChartLegend.Indicator tone='2' />
    <ChartLegend.Label>Desktop</ChartLegend.Label>
  </ChartLegend.Item>
</ChartLegend>
```

## ENUMS и контекст

`ChartLegend.ENUMS.Tone.Chart1`…`Chart5` → `--color-chart-N`. `Indicator.Dot` / `Line` на корне в `data-indicator`. Per-item форма не меняется — отдельный `ChartLegend` при need.

## Layout со charts

Согласуйте порядок tone с `fill`/`stroke` серий. Легенду ставьте рядом с графиком, который она описывает.
## Типичные ошибки интеграции (ChartLegend)

- Импорт только из `@mosuk/ui/components/ChartLegend` (PascalCase), не из legacy kebab в новом коде.
- Клиентский boundary: графики и legend/tooltip с интерактивом — директива `'use client'` в примере приложения.
- Не задавайте высоту только на родителе без `h-full` на chart host, если родитель flex без flex-1.

## Демо в kit

См. `packages/react/src/components/ChartLegend/demo/*.md` — fence с `@mosuk/ui/...` для docs-сайта и MCP после сборки.

## Согласование с ChartTooltip

Используйте тот же `indicator='line'`, если линейный график и tooltip с line marker — визуальная согласованность для пользователя.

| Chart | Рекомендуемый indicator легенды |
| --- | --- |
| LineChart / AreaChart | `dot` или `line` как в tooltip |
| BarChart / PieChart | `dot` |

## Reference: публичный API

Экспорт `ChartLegend.ENUMS` для tone и indicator. Нет слота Tooltip — только статическая легенда.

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
MCP slug: `chart-legend`.
