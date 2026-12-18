# ProgressCircle

Импорт:

```tsx
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';
```

Устаревший путь (deprecated): `@mosuk/ui/components/progress-circle`.

## Когда использовать

- Компактный круговой прогресс в кнопках, карточках, аватарах; значение 0–100 или свой `min`/`max`.
- Центр круга — children (иконка, проценты) поверх `ProgressCircle.Indicator`.
- `isLoading` — неопределённая анимация обводки.

Для горизонтальной полосы — `ProgressBar`.

## Anatomy

```tsx
<ProgressCircle>
  <ProgressCircle.Indicator />
</ProgressCircle>
```

`ProgressCircle.ENUMS.Variant`.

## Usage

```tsx
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';

export default function SaveProgress({ value }: { value: number }) {
  return (
    <ProgressCircle value={value} size={12} stroke={1} aria-label='Сохранение'>
      <ProgressCircle.Indicator />
    </ProgressCircle>
  );
}
```

## Examples

### С числом в центре

```tsx
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';

export default function WithLabel({ value }: { value: number }) {
  return (
    <ProgressCircle value={value} size={14} aria-label={`${value} процентов`}>
      <ProgressCircle.Indicator />
      <span className="text-xs font-medium tabular-nums">{value}%</span>
    </ProgressCircle>
  );
}
```

### Неопределённый

```tsx
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';

export default function Spinning() {
  return (
    <ProgressCircle isLoading size={10} aria-label='Загрузка'>
      <ProgressCircle.Indicator />
    </ProgressCircle>
  );
}
```

### Outline и толщина

```tsx
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';

export default function Thick() {
  return (
    <ProgressCircle value={30} variant='outline' stroke={2} size={16}>
      <ProgressCircle.Indicator />
    </ProgressCircle>
  );
}
```

## Styling

| Prop | `data-*` / inline |
| --- | --- |
| `size` | `--progress-circle-size-prop` на host |
| `stroke` | `--progress-circle-stroke` (модуль + prop) |
| `variant` | `data-variant` |
| `value`, `isLoading` | `data-value`, `data-loading`, `data-empty` |

**CSS-переменные** (host `.progressCircle`, не wrapper):

| Переменная | Кто задаёт |
| --- | --- |
| `--progress-circle-size-prop` | Prop `size` |
| `--progress-circle-size` | Utility `progress-circle-size-*` |
| `--progress-circle-stroke` | Prop `stroke`, `:root` token |
| `--progress-circle-track` | Kit / `data-variant` |
| `--progress-circle-variant` | Utility internal |

`ProgressCircle.Indicator` — `SVGAttributes<SVGSVGElement>` для редкой кастомизации SVG; дуги рисует kit.

## API

### `ProgressCircle`

| Prop | Тип | Описание |
| --- | --- | --- |
| `size` | `number` | Диаметр в единицах spacing |
| `stroke` | `number` | Толщина штриха |
| `variant` | enum Variant | Вид дорожки |
| `value` | `number` | Значение |
| `min` | `number` | Минимум |
| `max` | `number` | Максимум |
| `isLoading` | `boolean` | Индетерминат |
| `style` | `CSSProperties` | |
| `className` | `string` | Layout (`inline-flex`, margin) |
| `children` | `ReactNode` | `Indicator` + подпись |
| … | `HTMLAttributes<HTMLDataElement>` без `value`, `style` | ARIA, id |

### `ProgressCircle.Indicator`

| Prop | Тип |
| --- | --- |
| … | `SVGAttributes<SVGSVGElement>` |

## Accessibility

- `role="progressbar"` на корне, `aria-valuenow` при известном `value`.
- Подпись в центре не заменяет `aria-label`, если проценты не видны скринридеру в вашем layout.
- `isLoading`: не выставляйте `aria-valuenow`.

## Anti-patterns

### Bad

```tsx
<div className="[--progress-circle-track:#ccc]">
  <ProgressCircle value={50}>
    <ProgressCircle.Indicator />
  </ProgressCircle>
</div>
```

### Good

```tsx
<ProgressCircle value={50} variant="secondary">
  <ProgressCircle.Indicator />
</ProgressCircle>
```

### Bad

```tsx
<ProgressCircle value={50}>
  <svg className="stroke-primary" />
</ProgressCircle>
```

### Good

```tsx
<ProgressCircle value={50}>
  <ProgressCircle.Indicator />
</ProgressCircle>
```