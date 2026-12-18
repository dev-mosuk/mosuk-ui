# Avatar

Круглый (или squircle) аватар с фото, инициалами и состояниями загрузки. Слоты: `Avatar.View`, `Avatar.Fallback`.

Импорт: `import { Avatar } from '@mosuk/ui/components/Avatar';`  
Legacy (deprecated): `@mosuk/ui/components/avatar`.

## Когда использовать

- Профиль пользователя, список участников, упоминания.
- Фото с запасным вариантом при ошибке загрузки (`Avatar.Fallback`).
- Компактные группы — вместе с `AvatarGroup`.

## Anatomy

```tsx
<Avatar>
  <Avatar.View src="" alt="" />
  <Avatar.Fallback>AB</Avatar.Fallback>
</Avatar>
```

## Usage

По умолчанию `size={10}`, `variant='secondary'`.

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';

export function UserAvatar({ name, src }: { name: string; src: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

  return (
    <Avatar size={10} variant="secondary" press="scale">
      <Avatar.View src={src} alt={name} />
      <Avatar.Fallback>{initials}</Avatar.Fallback>
    </Avatar>
  );
}
```

## Examples

### Варианты рамки

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';

export function AvatarVariants() {
  return (
    <>
      <Avatar variant="primary">
        <Avatar.Fallback>PK</Avatar.Fallback>
      </Avatar>
      <Avatar variant="outline">
        <Avatar.Fallback>PK</Avatar.Fallback>
      </Avatar>
    </>
  );
}
```

### Размер и анимация

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';

export function LargeAvatar() {
  return (
    <Avatar size={14} animation="shimmer" isLoading>
      <Avatar.View src="/u.png" alt="Пользователь" />
      <Avatar.Fallback>?</Avatar.Fallback>
    </Avatar>
  );
}
```

### Только инициалы

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';

export function InitialsOnly() {
  return (
    <Avatar>
      <Avatar.Fallback>МК</Avatar.Fallback>
    </Avatar>
  );
}
```

### Disabled

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';

export function BlockedUser() {
  return (
    <Avatar isDisabled>
      <Avatar.Fallback>—</Avatar.Fallback>
    </Avatar>
  );
}
```

### Tertiary и ghost

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';

export function SoftVariants() {
  return (
    <>
      <Avatar variant="tertiary"><Avatar.Fallback>Т</Avatar.Fallback></Avatar>
      <Avatar variant="ghost"><Avatar.Fallback>G</Avatar.Fallback></Avatar>
    </>
  );
}
```

## Styling

### Props

`size`, `variant`, `animation`, `press` — на host `Avatar`. `Avatar.View` — `src`, `alt`, loading.

### data-*

| Элемент | Атрибуты |
| --- | --- |
| Avatar | `data-variant`, `data-size`, `data-animation`, `data-press`, `data-disabled` |
| Avatar.View | `data-loaded` |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--avatar-size-prop` | prop `size` |
| `--avatar-size` | utilities |
| `--avatar-variant`, `--avatar-animation`, `--avatar-press` | utilities |
| `--avatar-length`, `--avatar-bg`, `--avatar-border`, `--avatar-color`, `--avatar-radius`, `--avatar-shadow`, `--avatar-outline` | module |
| `--press-inline-size`, `--press-x`, `--press-y` | press на host |

Не задавайте `--avatar-bg` на родителе.

### className

Layout групп; не ломайте круг через `rounded-none` на host без необходимости.

## API

### Avatar

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'div'`) |
| `size` | `number` (default `10`) |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline' \| 'ghost'` (default `'secondary'`) |
| `animation` | `'none' \| 'shimmer'` |
| `press` | `'none' \| 'scale' \| 'highlight' \| 'ripple' \| false` |
| `isDisabled` | `boolean` |
| `className` | `string` |
| `children` | `Avatar.View` / `Avatar.Fallback` |

### Avatar.View

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'img'`) |
| `src` | `string` |
| `alt` | `string` |
| loading attrs | как у `img` |

### Avatar.Fallback

| Prop | Тип |
| --- | --- |
| `children` | `ReactNode` (инициалы) |

## Accessibility

- `Avatar.View`: обязательный осмысленный `alt` для фото; декоративное — `alt=""`.
- Инициалы в `Fallback` должны соответствовать имени пользователя.
- `isDisabled`: `aria-disabled` на host при интерактивном `as`.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--avatar-size-prop' as string]: 20 }}>
  <Avatar />
</div>
```

### Good

```tsx
<Avatar size={20} />
```

### Bad

```tsx
<Avatar>
  <img src="/a.png" className="size-full rounded-full" />
</Avatar>
```

### Good

```tsx
<Avatar>
  <Avatar.View src="/a.png" alt="Анна" />
  <Avatar.Fallback>АН</Avatar.Fallback>
</Avatar>
```