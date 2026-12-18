# Link

Текстовая ссылка с вариантами цвета и подчёркивания. Иконка после текста — только через `Link.Icon`, не произвольный svg сбоку.

Импорт: `import { Link } from '@mosuk/ui/components/Link';`  
Legacy (deprecated): `@mosuk/ui/components/link`.

## Когда использовать

- Внутренняя и внешняя навигация (`href`), полиморфно — `as` (например `Link` из Next.js).
- Inline-ссылки в тексте и в шапках с иконкой «внешняя» / «далее».
- Состояние `isDisabled` для недоступных маршрутов без смены на `button`.

Для действий без перехода — `Button` / `Chip`. Для блоков контента — не стилизуйте `div` как Link.

## Anatomy

```tsx
<Link>
  {children}
  <Link.Icon />
</Link>
```

## Usage

По умолчанию `variant='primary'`, `underline='hover'`.

```tsx
import { Link } from '@mosuk/ui/components/Link';

export function DocLink() {
  return (
    <Link href="/docs" variant="secondary" underline="always">
      Документация
      <Link.Icon />
    </Link>
  );
}
```

## Examples

### Варианты цвета

```tsx
import { Link } from '@mosuk/ui/components/Link';

export function LinkVariants() {
  return (
    <div className="flex flex-col gap-2">
      <Link href="#" variant="primary">
        Primary
      </Link>
      <Link href="#" variant="tertiary">
        Tertiary
      </Link>
      <Link href="#" variant="red">
        Ошибка
      </Link>
    </div>
  );
}
```

### Подчёркивание

```tsx
import { Link } from '@mosuk/ui/components/Link';

export function UnderlineModes() {
  return (
    <>
      <Link href="#" underline="none">
        Без линии
      </Link>
      <Link href="#" underline="hover">
        При наведении
      </Link>
      <Link href="#" underline="always">
        Всегда
      </Link>
    </>
  );
}
```

### Полиморфный маршрут

```tsx
import NextLink from 'next/link';
import { Link } from '@mosuk/ui/components/Link';

export function AppLink({ href, label }: { href: string; label: string }) {
  return (
    <Link as={NextLink} href={href} variant="primary">
      {label}
    </Link>
  );
}
```

### Недоступная ссылка

```tsx
import { Link } from '@mosuk/ui/components/Link';

export function DisabledNav() {
  return (
    <Link href="/billing" isDisabled aria-disabled>
      Тарифы (скоро)
    </Link>
  );
}
```

### Внешний URL с иконкой

```tsx
import { Link } from '@mosuk/ui/components/Link';

export function External() {
  return (
    <Link href="https://example.com" target="_blank" rel="noopener noreferrer">
      Сайт
      <Link.Icon />
    </Link>
  );
}
```

## Styling

### Props вместо классов

Цвет — `variant`, подчёркивание — `underline`. Gap между текстом и иконкой задаёт host.

### data-*

| Атрибут | Источник |
| --- | --- |
| `data-variant` | `variant` |
| `data-underline` | `underline` |
| `data-disabled` | `isDisabled` |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--link-variant` | `@utility link-variant-*` |
| `--link-underline` | `@utility link-underline-*` |
| `--link-color` | module CSS по `data-variant` |
| `--link-gap` | module CSS (default spacing) |

Не задавайте `--link-color` на родительском контейнере.

### className

Layout (`inline-flex`, `gap-*` снаружи допустимы; не перекрывайте цвет host).

## API

### Link

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'a'`) |
| `ref` | `Ref<any>` |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'red' \| 'green' \| 'blue' \| 'orange' \| 'yellow'` |
| `underline` | `'none' \| 'hover' \| 'always'` |
| `isDisabled` | `boolean` |
| `style` | `CSSProperties` |
| `className` | `string` |
| `children` | `ReactNode` |

Плюс атрибуты `as` (`href` для `a`, и т.д.).

### Link.Icon

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'span'`) |
| `ref` | `Ref<any>` |
| `style` | `CSSProperties` |
| `className` | `string` |
| `children` | `ReactNode` (кастомная иконка вместо default) |

## Accessibility

- Реальный `href` и осмысленный текст ссылки; избегайте «подробнее» без контекста.
- `isDisabled`: `aria-disabled`, снимите фокус с клавиатуры или блокируйте переход в обработчике.
- `Link.Icon` декоративна по умолчанию — при единственном контенте-иконке задайте имя ссылки.
- Контраст: используйте `variant`, не ослабляйте цвет utility-классами.

## Anti-patterns

### Bad

```tsx
<Link href="/x" className="text-zinc-400">
  <ArrowRight className="size-4 shrink-0" />
  Далее
</Link>
```

### Good

```tsx
<Link href="/x">
  Далее
  <Link.Icon />
</Link>
```

### Bad

```tsx
<div style={{ ['--link-color' as string]: 'red' }}>
  <Link href="#">Ссылка</Link>
</div>
```

### Good

```tsx
<Link href="#" variant="red">
  Ссылка
</Link>
```