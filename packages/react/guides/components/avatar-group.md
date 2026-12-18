# AvatarGroup — agent guide

## Назначение

Avatar children; max + AvatarGroup.Count. overlap clip|ring.

## Import

```ts
import { AvatarGroup } from '@mosuk/ui/components/AvatarGroup';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `avatar-group`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--avatar-' as string]: '…' }}><AvatarGroup /></div>
```

### Good

```tsx
<AvatarGroup />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
