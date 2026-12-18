# Typography

Типографика задаёт масштаб, цвет и поведение текста на странице: заголовки, параграфы, подписи и muted copy.

Импорт: `import { Typography } from '@mosuk/ui/components/Typography';`  
Legacy (deprecated): `@mosuk/ui/components/typography`.

## Когда использовать

- Заголовки секций (`type='h1'…'h6'`) и основной текст (`p1`–`p6`) вне action-host (Button, Chip, Link).
- Вторичный и тертиарный текст через `variant`, приглушение — `isMuted`.
- Интерактивный текст с press-эффектом (`press`) без смены семантики на кнопку.

Не вкладывайте `Typography` в Button, Chip или Link ради размера шрифта — у host уже есть типографика.

## Anatomy

```tsx
<Typography />
```

## Usage

По умолчанию `type='p2'`, `variant='secondary'`. Семантический тег выводится из `type`, если не задан `as`.

```tsx
import { Typography } from '@mosuk/ui/components/Typography';

export function SectionLead() {
  return (
    <>
      <Typography type="h3" variant="primary">
        Заголовок блока
      </Typography>
      <Typography type="p2">Основной текст абзаца.</Typography>
      <Typography type="p4" isMuted>
        Подпись или вспомогательная строка
      </Typography>
    </>
  );
}
```

## Examples

### Шкала заголовков и текста

```tsx
import { Typography } from '@mosuk/ui/components/Typography';

export function TypeScale() {
  return (
    <div className="flex flex-col gap-2">
      <Typography type="h2">Заголовок страницы</Typography>
      <Typography type="p1">Крупный вводный абзац.</Typography>
      <Typography type="p3">Стандартный текст карточки.</Typography>
      <Typography type="p5" isMuted>
        Мета-информация
      </Typography>
    </div>
  );
}
```

### Вариант цвета и выравнивание

```tsx
import { Typography } from '@mosuk/ui/components/Typography';

export function StatusLine() {
  return (
    <Typography type="p3" variant="red" align="center" weight="medium">
      Ошибка сохранения
    </Typography>
  );
}
```

### Обрезка и shimmer

```tsx
import { Typography } from '@mosuk/ui/components/Typography';

export function SkeletonTitle() {
  return (
    <Typography
      type="p2"
      isTruncate
      animation="shimmer"
      className="max-w-xs"
    >
      Длинное название товара, которое не помещается в одну строку
    </Typography>
  );
}
```

## Styling

### Props вместо самодельных классов

Размер и семантика — `type`, цвет — `variant`, межстрочный — `lineHeight`, начертание — `weight`. Не задавайте `text-*` / `font-*` на host вместо props.

### data-*

| Атрибут | Источник | Назначение |
| --- | --- | --- |
| `data-type` | prop `type` | Шкала типографики |
| `data-variant` | prop `variant` | Цветовой вариант |
| `data-align` | prop `align` | Выравнивание |
| `data-weight` | prop `weight` | Начертание |
| `data-leading` | prop `lineHeight` | Межстрочный интервал |
| `data-animation` | prop `animation` | `none` \| `shimmer` |
| `data-press` | prop `press` | Press-эффект |
| `data-muted` | `isMuted` | Пониженная opacity |

### CSS variables

Переменные фичи в `styles/styles.module.css` и `styles/utilities.css`. **Не** задавайте их на родительской обёртке — только props или редкий `style` на `Typography`.

| Переменная | Кто задаёт |
| --- | --- |
| `--typography-color` | kit CSS по `data-variant` / muted |
| `--typography-opacity` | kit CSS при `data-muted` |
| `--typography-shimmer` | kit CSS для shimmer |
| `--typography-type` | `@utility typography-type-*` |
| `--typography-align` | `@utility typography-align-*` |
| `--typography-weight` | `@utility typography-weight-*` |
| `--typography-leading` | `@utility typography-leading-*` |
| `--typography-variant` | `@utility typography-variant-*` |
| `--typography-animation` | `@utility typography-animation-*` |
| `--typography-press` | `@utility typography-press-*` |
| `--press-inline-size`, `--press-x`, `--press-y` | kit в `onPointerDown` при press |

### className

Только layout: `max-w-*`, `flex-1`, отступы сетки. Не перекрашивайте host вместо `variant`.

## API

### Typography

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default из `type`) |
| `ref` | `Ref<any>` |
| `type` | `'h1'…'h6' \| 'p1'…'p6'` (default `'p2'`) |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'red' \| 'green' \| 'blue' \| 'orange' \| 'yellow'` (default `'secondary'`) |
| `align` | `'start' \| 'center' \| 'end' \| 'justify'` (default `'start'`) |
| `weight` | `'light' \| 'normal' \| 'medium' \| 'semibold' \| 'bold'` |
| `lineHeight` | `'none' \| 'tight' \| 'snug' \| 'normal' \| 'relaxed' \| 'loose'` |
| `animation` | `'none' \| 'shimmer'` (default `'none'`) |
| `press` | `'none' \| 'scale' \| 'highlight' \| 'ripple' \| false` (default `'none'`) |
| `isMuted` | `boolean` |
| `isTruncate` | `boolean` |
| `style` | `CSSProperties` |
| `className` | `string` |
| `onPointerDown` | `PointerEventHandler` |
| `children` | `ReactNode` |

Плюс атрибуты элемента `as`, кроме коллизий.

## Accessibility

- Семантика заголовков: используйте подходящий `type` или явный `as` (`h1`–`h6`, `p`, `small`).
- При `press` не меняйте роль элемента; для настоящих кнопок — `Button`.
- `isTruncate`: убедитесь, что полный текст доступен (tooltip, `title`, раскрытие).
- `prefers-reduced-motion`: shimmer и press ослабляются в CSS.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--typography-color' as string]: 'purple' }}>
  <Typography type="p2">Текст</Typography>
</div>
```

### Good

```tsx
<Typography type="p2" variant="primary">
  Текст
</Typography>
```

### Bad

```tsx
<Button size={8}>
  <Typography type="p4">Подпись</Typography>
</Button>
```

### Good

```tsx
<Button size={8}>Подпись</Button>
```