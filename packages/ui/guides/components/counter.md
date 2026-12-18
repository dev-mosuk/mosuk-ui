# Counter — agent guide

## Назначение

`value` required. `animation`: count|flip. children запрещены.

## Import

```ts
import { Counter } from '@mosuk/ui/components/Counter';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `counter`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--counter-' as string]: '…' }}><Counter /></div>
```

### Good

```tsx
<Counter />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
