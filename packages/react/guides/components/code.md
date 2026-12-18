# Code — agent guide

## Назначение

Обязателен `code: string`. Тема — `syntax`. Не raw `<pre>` для kit-доков.

## Import

```ts
import { Code } from '@mosuk/ui/components/Code';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `code`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--code-' as string]: '…' }}><Code /></div>
```

### Good

```tsx
<Code />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
