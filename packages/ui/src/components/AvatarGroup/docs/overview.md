# AvatarGroup

Группа аватаров с наложением, лимитом `max` и ячейкой «+N» (`AvatarGroup.Count`). Наследует `size` / `variant` на дочерние `Avatar`.

Импорт: `import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';`  
Legacy (deprecated): `@mosuk/ui/components/avatar-group`.

## Когда использовать

- Участники чата, reviewers PR, команда проекта.
- Сетка (`isGrid`) вместо стека overlap.
- Ограничение видимых лиц через `max`.

Дети — только `Avatar` (и опционально `AvatarGroup.Count`).

## Anatomy

```tsx
<AvatarGroup max={4}>
  <Avatar>…</Avatar>
  <AvatarGroup.Count />
</AvatarGroup>
```

## Usage

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export function Team({ users }: { users: { id: string; name: string }[] }) {
  return (
    <AvatarGroup size={10} max={3} overlap="clip">
      {users.map((user) => (
        <Avatar key={user.id}>
          <Avatar.Fallback>{user.name.slice(0, 2)}</Avatar.Fallback>
        </Avatar>
      ))}
      <AvatarGroup.Count />
    </AvatarGroup>
  );
}
```

Примечание: импорт `Avatar` — `@mosuk/ui/components/Avatar`; `AvatarGroup` — отдельный subpath.

## Examples

### Overlap

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export function OverlapStack() {
  return (
    <AvatarGroup overlap="ring">
      <Avatar><Avatar.Fallback>A</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>B</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>C</Avatar.Fallback></Avatar>
    </AvatarGroup>
  );
}
```

### Max и Count

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export function WithOverflow() {
  return (
    <AvatarGroup max={2}>
      <Avatar><Avatar.Fallback>1</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>2</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>3</Avatar.Fallback></Avatar>
      <AvatarGroup.Count />
    </AvatarGroup>
  );
}
```

### Grid

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export function GridAvatars() {
  return (
    <AvatarGroup isGrid size={8}>
      <Avatar><Avatar.Fallback>1</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>2</Avatar.Fallback></Avatar>
    </AvatarGroup>
  );
}
```

### Размер и variant группы

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export function SmallPrimary() {
  return (
    <AvatarGroup size={8} variant="primary">
      <Avatar><Avatar.Fallback>У</Avatar.Fallback></Avatar>
    </AvatarGroup>
  );
}
```

### Ring overlap

```tsx
import { Avatar } from '@mosuk/ui/components/Avatar';
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';

export function RingStack() {
  return (
    <AvatarGroup overlap="ring" size={9}>
      <Avatar><Avatar.Fallback>R1</Avatar.Fallback></Avatar>
      <Avatar><Avatar.Fallback>R2</Avatar.Fallback></Avatar>
    </AvatarGroup>
  );
}
```

## Styling

### Props

`size`, `variant` прокидываются в контекст для `Avatar`. `overlap` / `isGrid` — раскладка.

### data-*

| Атрибут | Источник |
| --- | --- |
| `data-grid` | `isGrid` |
| `data-overlap` | `overlap` (не в grid) |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--avatar-group-overlap` | module |
| `--avatar-group-overlap-mode` | utilities |
| `--avatar-group-cut-*` | overlap seam |
| `--avatar-group-seam` | module |
| `--avatar-group-ring` | module |

Не задавайте `--avatar-group-overlap` на внешнем layout.

### className

Внешние отступы; не ломайте cut-mask utility-классами на детях.

`max` скрывает лишние `Avatar` в DOM-порядке; порядок children влияет на то, кто виден.

## API

### AvatarGroup

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'nav'`) |
| `size` | `Avatar.Props['size']` |
| `variant` | `Avatar.Props['variant']` |
| `max` | `number` |
| `isGrid` | `boolean` |
| `overlap` | `'clip' \| 'ring'` |
| `className` | `string` |
| `children` | `Avatar`, `AvatarGroup.Count` |

### AvatarGroup.Count

Отображает «+N» по числу скрытых аватаров (см. исходники count).

## Accessibility

- `as='nav'` по умолчанию — для чисто декоративной группы смените на `div` и `aria-hidden` при необходимости.
- У каждого `Avatar` — имена в `Fallback` / `alt` фото.
- `Count`: озвучивается как «ещё N участников» — дополните `aria-label` на группе.
- В режиме `isGrid` overlap не применяется — не ожидайте cut-mask как у стека.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--avatar-group-overlap' as string]: '0px' }}>
  <AvatarGroup />
</div>
```

### Good

```tsx
<AvatarGroup overlap="clip">…</AvatarGroup>
```

### Bad

```tsx
<AvatarGroup>
  <img src="/a.png" />
</AvatarGroup>
```

### Good

```tsx
<AvatarGroup>
  <Avatar><Avatar.View src="/a.png" alt="А" /></Avatar>
</AvatarGroup>
```

Для одиночного пользователя используйте один `Avatar` без группы — меньше разметки и тот же визуал.

`AvatarGroup.Count` нужен только при `max` меньше числа children.

В overlay `ring` видна обводка стыка; в `clip` — вырез по дуге.