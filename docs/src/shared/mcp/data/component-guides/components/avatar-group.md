# AvatarGroup — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/AvatarGroup';
```

## Анатомия

```tsx
import { Avatar } from 'mosuk-ui/components/Avatar';
import { AvatarGroup } from 'mosuk-ui/components/AvatarGroup';

<AvatarGroup>
  <Avatar>
    <Avatar.View />
    <Avatar.Fallback />
  </Avatar>
  <AvatarGroup.Count />
</AvatarGroup>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `avatar-group` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import avatar from '@/app/(docs)/components/avatar/.partials/images/avatar.jpg';
import { Avatar } from 'mosuk-ui/components/Avatar';
import { AvatarGroup } from 'mosuk-ui/components/AvatarGroup';

export default function Example() {
  return (
    <AvatarGroup size={10} variant='secondary'>
      <Avatar>
        <Avatar.View src={avatar.src} alt='МК' />
        <Avatar.Fallback>МК</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>АН</Avatar.Fallback>
      </Avatar>
      <Avatar>
        <Avatar.Fallback>ИС</Avatar.Fallback>
      </Avatar>
      <AvatarGroup.Count>+2</AvatarGroup.Count>
    </AvatarGroup>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/avatar` → `mosuk-ui/components/avatar`
