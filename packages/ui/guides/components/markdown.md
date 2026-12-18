# Markdown — agent guide

## Назначение

children — string MD only. `isStreaming` для потока.

## Import

```ts
import { Markdown } from '@mosuk/ui/components/Markdown';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `markdown`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--markdown-' as string]: '…' }}><Markdown /></div>
```

### Good

```tsx
<Markdown />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
