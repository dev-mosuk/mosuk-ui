# Avatar — agent guide

## Назначение

Avatar.View + Avatar.Fallback. size/variant на host.

## Import

```ts
import { Avatar } from '@mosuk/ui/components/Avatar';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `avatar`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--avatar-' as string]: '…' }}><Avatar /></div>
```

### Good

```tsx
<Avatar />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
