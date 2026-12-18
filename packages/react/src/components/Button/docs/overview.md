# Button

Import: `mosuk-ui/components/Button`

Legacy (deprecated): `mosuk-ui/components/button`.

```tsx
import { Button } from 'mosuk-ui/components/Button';
```

## Usage

Children: icon + text (no `Typography` inside). Size via `size` (number). Look via `variant`.

```tsx
<Button size={8} variant='primary' press='scale' onClick={onAdd}>
  <Plus strokeWidth={2} />
  Добавить
</Button>
```

## Props (public)

| Prop | Notes |
| --- | --- |
| `size` | number (maps to button-size utilities) |
| `variant` | `primary` \| `secondary` \| `tertiary` \| `outline` \| `ghost` |
| `format` | `button` \| `icon` |
| `press` | `none` \| `scale` \| `highlight` \| `ripple` \| `false` |
| `animation` | `none` \| `shimmer` |
| `isDisabled` / `isLoading` / `isActive` | flags |
| `as` | polymorphic tag |
| `className` | last |

## Anti-patterns

- Do not invent `color` / `tone` props.
- Do not wrap label in `Typography`.
- Do not put `shrink-0` / `size-*` on icons inside Button.
