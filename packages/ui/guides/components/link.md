# Link — agent guide

## Назначение

Текстовая ссылка; иконка — только `Link.Icon`.

## Import

```ts
import { Link } from '@mosuk/ui/components/Link';
```

## Анатомия

```tsx
<Link href="/path">Текст<Link.Icon /></Link>
```

## Как собрать

1. `variant`, `underline`, `isDisabled` на host.
2. Next.js: `as={NextLink}` + `href`.
3. Не вставляй lucide напрямую вместо `Link.Icon`.

## Встроенные стили

Не `--link-color` на родителе.

### Bad

```tsx
<Link href="#"><ArrowRight />Далее</Link>
```

### Good

```tsx
<Link href="#">Далее<Link.Icon /></Link>
```

## Anti-patterns

- Сырой svg вместо Link.Icon
- utility-цвет на host
- Typography только ради размера

## Соседи

- `button`, `breadcrumbs`
