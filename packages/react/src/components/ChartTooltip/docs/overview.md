# ChartTooltip

Всплывающая подсказка для графиков в стиле kit Tooltip: compound-разметка (`Header`, `Item`, `Indicator`, `Label`, `Value`) и авто-сборщик `Content` для Recharts.

```tsx
import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';
```

Legacy (deprecated): `@mosuk/ui/components/chart-tooltip`.

## Когда использовать

- **Кастомный** tooltip в `content={…}` cartesian/radar/pie charts вместо `*.TooltipContent`.
- Статические превью в доке или story (как обычный блок).
- `ChartTooltip.Content` — когда нужен тот же UI, но с полным контролем вручную (вне Recharts renderer).

Встроенные `AreaChart.TooltipContent` и аналоги уже проксируют в `ChartTooltip.Content`.

## Anatomy

```tsx
<ChartTooltip isActive variant='primary' indicator='dot'>
  <ChartTooltip.Header>Январь</ChartTooltip.Header>
  <ChartTooltip.Item>
    <ChartTooltip.Indicator color='var(--color-chart-2)' />
    <ChartTooltip.Label>Выручка</ChartTooltip.Label>
    <ChartTooltip.Value>2400</ChartTooltip.Value>
  </ChartTooltip.Item>
</ChartTooltip>
```

| Слот | Роль |
| --- | --- |
| `ChartTooltip` | Surface, `data-variant`, `data-indicator` |
| `Header` | Muted заголовок (ось / период) |
| `Item` | Строка серии |
| `Indicator` | Маркер, `color` → `--chart-tooltip-indicator` |
| `Label` / `Value` | Подпись и число |
| `Content` | Авто из `payload` Recharts |

## Usage

1. `isActive={false}` — компонент не рендерится (`null`).
2. `variant` — `primary` \| `secondary` \| `tertiary` (`ChartTooltip.ENUMS.Variant`).
3. `indicator` на корне наследуют индикаторы в `Item` через контекст.
4. `ChartTooltip.Indicator color='…'` задаёт inline `--chart-tooltip-indicator`.
5. В Recharts: `content={<AreaChart.TooltipContent />}` или ручной `<ChartTooltip.Content active payload label />`.

## Examples

### Ручная разметка

```tsx
'use client';

import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

export default function ManualTooltip() {
  return (
    <ChartTooltip>
      <ChartTooltip.Header>March</ChartTooltip.Header>
      <ChartTooltip.Item>
        <ChartTooltip.Indicator color='var(--color-chart-2)' />
        <ChartTooltip.Label>Revenue</ChartTooltip.Label>
        <ChartTooltip.Value>$12.4k</ChartTooltip.Value>
      </ChartTooltip.Item>
    </ChartTooltip>
  );
}
```

### Варианты surface

```tsx
<ChartTooltip variant='secondary' indicator='line'>
  <ChartTooltip.Item>
    <ChartTooltip.Label>CPU</ChartTooltip.Label>
    <ChartTooltip.Value>64%</ChartTooltip.Value>
  </ChartTooltip.Item>
</ChartTooltip>
```

### Content из payload

```tsx
<ChartTooltip.Content
  active
  label='Q1'
  payload={[{ name: 'Mobile', value: 420, color: 'var(--color-chart-1)' }]}
  valueFormatter={(v) => `${v} users`}
/>
```

## Styling

| Проп | Где | Эффект |
| --- | --- | --- |
| `variant` | корень | `data-variant` → переопределение `--tooltip-*` |
| `indicator` | корень | `data-indicator`, форма `data-shape` на Indicator |
| `color` | `Indicator` | inline `--chart-tooltip-indicator` |
| `className` | корень | тень, padding не трогать без need |

### data-*

| Атрибут | Элемент |
| --- | --- |
| `data-variant` | корень `ChartTooltip` |
| `data-indicator` | корень |
| `data-shape` | `Indicator` (dot \| line) |

Класс: `mosuk-chart-tooltip`.

### CSS-переменные

Задаёт `styles.module.css` на `.chartTooltip` и ветках `[data-variant=…]`:

| Переменная | Назначение |
| --- | --- |
| `--tooltip-bg`, `--tooltip-color`, `--tooltip-border`, `--tooltip-radius`, `--tooltip-shadow` | Surface (как Tooltip) |
| `--chart-tooltip-muted` | Header, Label |
| `--chart-tooltip-indicator` | Фон маркера (default chart-1; override через `color` проп) |

Dark theme переопределяет variant-ветки внутри `[data-theme='dark'] .chartTooltip`.

## API

### ChartTooltip

| Prop | По умолчанию | Описание |
| --- | --- | --- |
| `isActive` | `true` | При `false` return `null` |
| `indicator` | `'dot'` | `'dot' \| 'line'` |
| `variant` | Tooltip default | `primary` / `secondary` / `tertiary` |
| `className` | — | на корень |
| `children` | — | Header, Item |

### ChartTooltip.Content

| Prop | Описание |
| --- | --- |
| `active` | Показать (как Recharts) |
| `payload` | Массив series entries |
| `label` | Заголовок |
| `isHeaderHidden` | Скрыть header |
| `indicator` | Форма маркера |
| `labelFormatter`, `valueFormatter` | Форматтеры |

### ChartTooltip.Indicator

| Prop | Описание |
| --- | --- |
| `color` | CSS-цвет → `--chart-tooltip-indicator` |

### Header / Item / Label / Value

Composition-only: `children`, стандартные HTML attrs на соответствующих div/span.

## Accessibility

- Tooltip при hover **не доступен** с клавиатуры в типичном Recharts flow — не прячьте единственную копию числа в tooltip.
- Контраст surface/текста обеспечивается variant токенами; не снижайте на custom `className` opacity.
- `Header` и `Label` используют muted цвет — проверьте на фоне `secondary` в dark theme.

## Anti-patterns

### Плохо

```tsx
<ChartTooltip className='bg-black text-white'>
  …
</ChartTooltip>
// Ломает variant токены

<ChartTooltip isActive={false}>…</ChartTooltip>
// Пусто в превью без объяснения

<div className='rounded-xl border p-4'>fake tooltip</div>
// Дублирование вместо ChartTooltip
```

### Хорошо

```tsx
<ChartTooltip variant='primary' indicator='line'>
  <ChartTooltip.Header>{period}</ChartTooltip.Header>
  <ChartTooltip.Item>
    <ChartTooltip.Indicator color={seriesColor} />
    <ChartTooltip.Label>{name}</ChartTooltip.Label>
    <ChartTooltip.Value>{formatted}</ChartTooltip.Value>
  </ChartTooltip.Item>
</ChartTooltip>
```

## Variant matrix

`primary` / `secondary` / `tertiary` → `data-variant` переопределяют `--tooltip-bg`, border, shadow (см. dark в CSS).

## Recharts Content

`ChartTooltip.Content` принимает `active`, `payload`, `label` из renderer. `valueFormatter` только для Value, не для Header.

## z-index

`.chartTooltip` и wrapper charts: `z-index: 50`.
## Типичные ошибки интеграции (ChartTooltip)

- Импорт только из `@mosuk/ui/components/ChartTooltip` (PascalCase), не из legacy kebab в новом коде.
- Клиентский boundary: графики и legend/tooltip с интерактивом — директива `'use client'` в примере приложения.
- Не задавайте высоту только на родителе без `h-full` на chart host, если родитель flex без flex-1.

## Демо в kit

См. `packages/react/src/components/ChartTooltip/demo/*.md` — fence с `@mosuk/ui/...` для docs-сайта и MCP после сборки.

## Reference: ChartTooltip vs Tooltip

Визуально наследует `--tooltip-*` как kit Tooltip, но разметка compound под series rows. `isActive` на ChartTooltip — kit guard, не Recharts.

## Сборка документации

После изменения `demo/*.md` и этого файла запустите pipeline docs-сборки пакета, чтобы MCP `get_component_docs` подтянул актуальный Example.
