# Avatar — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Avatar';
```

## Анатомия

```tsx
import { Avatar } from 'mosuk-ui/components/Avatar';

<Avatar>
  <Avatar.View />
  <Avatar.Fallback />
</Avatar>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `avatar` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import avatar from '@/app/(docs)/components/avatar/.partials/images/avatar.jpg';
import { Avatar } from 'mosuk-ui/components/Avatar';

export default function Example() {
  return (
    <Avatar size={12}>
      <Avatar.View src={avatar.src} alt='User' />
      <Avatar.Fallback>МК</Avatar.Fallback>
    </Avatar>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/avatar-group` → `mosuk-ui/components/avatar-group`
