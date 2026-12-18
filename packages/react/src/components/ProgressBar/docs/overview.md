# ProgressBar

Импорт:

```tsx
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';
```

Устаревший путь (deprecated): `@mosuk/ui/components/progress-bar`.

## Когда использовать

- Горизонтальный прогресс загрузки файла, шага мастера, заполнения формы с числовым `value`.
- Неопределённый прогресс: `isLoading` без `value` / `aria-valuenow`.
- Подпись или проценты — children рядом с полосой; сам host уже `role="progressbar"`.

Для кругового индикатора — `ProgressCircle`. Для текста-плейсхолдера — `Skeleton`.

## Anatomy

Из `index.ts`:

```tsx
<ProgressBar>
  <ProgressBar.Indicator />
</ProgressBar>
```

Дополнительно: `ProgressBar.ENUMS.Variant`.

## Usage

Значение и диапазон — на `ProgressBar`. Индикатор заполнения — обязательный child `ProgressBar.Indicator` (span с заливкой). Без подписи добавьте `aria-label` на корень.

```tsx
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

export default function UploadProgress({ value }: { value: number }) {
  return (
    <ProgressBar
      value={value}
      min={0}
      max={100}
      size={2}
      variant='primary'
      aria-label='Загрузка файла'
    >
      <ProgressBar.Indicator />
    </ProgressBar>
  );
}
```

## Examples

### Контролируемое значение

```tsx
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

export default function Determinate() {
  return (
    <ProgressBar value={65} aria-label='Готово'>
      <ProgressBar.Indicator />
    </ProgressBar>
  );
}
```

### Загрузка без процента

```tsx
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

export default function Indeterminate() {
  return (
    <ProgressBar isLoading aria-label='Идёт загрузка'>
      <ProgressBar.Indicator />
    </ProgressBar>
  );
}
```

### Размер и вариант

```tsx
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

export default function OutlineThin() {
  return (
    <ProgressBar value={40} size={1} variant='outline'>
      <ProgressBar.Indicator />
    </ProgressBar>
  );
}
```

### Кастомный диапазон

```tsx
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

export default function CustomRange() {
  return (
    <ProgressBar value={3} min={1} max={5} aria-label='Шаг 3 из 5'>
      <ProgressBar.Indicator />
    </ProgressBar>
  );
}
```

## Styling

| Способ | Эффект |
| --- | --- |
| `size` | `data-size`; inline `--progress-bar-size-prop` на host |
| `variant` | `data-variant`: `primary` \| `secondary` \| `tertiary` \| `outline` |
| `value` / `isLoading` | `data-value`, `data-loading`; kit выставляет `--progress-bar-value` (ширина индикатора) |
| `className` | Layout корня (`w-full`, margin). Не перекрашивайте track через утилиты поверх variant. |

**Переменные** (только на элементе `.progressBar`, не на внешнем wrapper):

| Переменная | Кто задаёт |
| --- | --- |
| `--progress-bar-size-prop` | Prop `size` → inline style kit |
| `--progress-bar-size` | Utility `progress-bar-size-*` (редко; prefer `size`) |
| `--progress-bar-variant` | Utility / internal |
| `--progress-bar-track` | Kit по `data-variant` |
| `--progress-bar-border` | Kit |
| `--progress-bar-outline` | Kit |
| `--progress-bar-shadow` | Kit |
| `--progress-bar-value` | Kit из `value` (не задавать вручную на wrapper) |

`ProgressBar.Indicator` — `HTMLAttributes<HTMLSpanElement>`: только `className` для редких случаев; заливка от `--progress-bar-value`.

## API

### `ProgressBar`

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `size` | `number` | `2` (через CSS fallback) | Высота в шагах `--spacing` |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline'` | `'primary'` | Стиль дорожки |
| `value` | `number` | `0` | Текущее значение |
| `min` | `number` | `0` | Минимум |
| `max` | `number` | `100` | Максимум |
| `isLoading` | `boolean` | `false` | Неопределённый прогресс |
| `style` | `CSSProperties` | — | Доп. inline (не подменяйте `--progress-bar-value`) |
| `className` | `string` | — | Layout |
| `children` | `ReactNode` | — | `ProgressBar.Indicator` |
| … | `HTMLAttributes<HTMLDataElement>` кроме `value`, `style` | — | `aria-label`, `id`, … |

### `ProgressBar.Indicator`

| Prop | Тип | Описание |
| --- | --- | --- |
| … | `HTMLAttributes<HTMLSpanElement>` | Атрибуты span-индикатора |

## Accessibility

- Корень — `<data role="progressbar">` с `aria-valuemin`, `aria-valuemax`, `aria-valuenow` (кроме `isLoading`).
- Всегда давайте доступное имя: `aria-label` или видимая подпись, связанная через `aria-labelledby`.
- Не дублируйте `role="progressbar"` на wrapper.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--progress-bar-value' as string]: '80%' }}>
  <ProgressBar value={20}>
    <ProgressBar.Indicator />
  </ProgressBar>
</div>
```

### Good

```tsx
<ProgressBar value={80} aria-label='Прогресс'>
  <ProgressBar.Indicator />
</ProgressBar>
```

### Bad

```tsx
<ProgressBar>
  <div className="h-2 bg-primary w-1/2" />
</ProgressBar>
```

### Good

```tsx
<ProgressBar value={50}>
  <ProgressBar.Indicator />
</ProgressBar>
```