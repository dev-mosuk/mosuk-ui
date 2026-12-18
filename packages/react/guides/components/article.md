# Article — agent guide

## Назначение

Ориентация `vertical`|`horizontal` на `Article`. Не onclick на article без клавиатуры.

## Import

```ts
import { Article } from '@mosuk/ui/components/Article';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `article`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--article-' as string]: '…' }}><Article /></div>
```

### Good

```tsx
<Article />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
