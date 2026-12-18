# Counter

Анимированное отображение числа: смена цифр (`animation='count'`) или flip-эффект (`animation='flip'`). Обязательный prop `value`.

Импорт: `import { Counter } from '@mosuk/ui/components/Counter';`  
Legacy (deprecated): `@mosuk/ui/components/counter`.

## Когда использовать

- KPI на дашборде, корзина, лайки с плавным изменением.
- Flip-анимация для «одометра».
- Не для ввода числа — используйте `Input`.

## Anatomy

```tsx
<Counter value={0} animation="count" />
```

Внутренне выбирается `CounterCount` или `CounterFlip`; публичный API — один компонент.

## Usage

```tsx
import { Counter } from '@mosuk/ui/components/Counter';

export function CartTotal({ total }: { total: number }) {
  return (
    <Counter value={total} animation="count" className="tabular-nums" />
  );
}
```

## Examples

### Count-анимация

```tsx
import { Counter } from '@mosuk/ui/components/Counter';

export function LiveCount({ n }: { n: number }) {
  return <Counter value={n} animation="count" />;
}
```

### Flip-анимация

```tsx
import { Counter } from '@mosuk/ui/components/Counter';

export function Odometer({ miles }: { miles: number }) {
  return <Counter value={miles} animation="flip" />;
}
```

### Дробные значения

```tsx
import { Counter } from '@mosuk/ui/components/Counter';

export function Price({ amount }: { amount: number }) {
  return <Counter value={amount} animation="count" />;
}
```

### Полиморфный тег

```tsx
import { Counter } from '@mosuk/ui/components/Counter';

export function StrongKpi({ value }: { value: number }) {
  return (
    <Counter as="strong" value={value} animation="count" />
  );
}
```

## Styling

### Props

`animation` переключает движок. Размер шрифта — `className` / родительская типографика.

### data-*

| Атрибут | Где |
| --- | --- |
| `data-animation='count'` | внутренний count |
| `data-animation='flip'` | внутренний flip |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--counter-animation` | utilities |
| `--digit` | flip-слой |
| `--value` | анимация count |

Не задавайте `--digit` на родителе.

### className

`tabular-nums`, выравнивание в сетке KPI.

## API

### Counter

| Prop | Тип |
| --- | --- |
| `value` | `number` (required) |
| `animation` | `'count' \| 'flip'` (default `'count'`) |
| `as` | `ElementType` (default `'span'`) |
| `ref` | `Ref<any>` |
| `className` | `string` |
| `style` | `CSSProperties` |

`children` не поддерживаются.

## Accessibility

- Число должно быть доступно как текст (компонент рендерит текстовые узлы).
- При частом обновлении `value` учитывайте `prefers-reduced-motion` (ослабление в CSS).
- Дополните подпись («Всего товаров:») рядом, не только цифру.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--digit' as string]: 0 }}>
  <Counter value={5} animation="flip" />
</div>
```

### Good

```tsx
<Counter value={5} animation="flip" />
```

### Bad

```tsx
<Counter value={n}>{n}</Counter>
```

### Good

```tsx
<Counter value={n} />
```