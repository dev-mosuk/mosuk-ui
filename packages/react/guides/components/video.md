# Video — agent guide

## Назначение

Нативные video attrs. Не дублировать стили border kit.

## Import

```ts
import { Video } from '@mosuk/ui/components/Video';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `video`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--video-' as string]: '…' }}><Video /></div>
```

### Good

```tsx
<Video />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
