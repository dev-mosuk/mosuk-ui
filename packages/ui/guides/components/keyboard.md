# Keyboard — agent guide

## Назначение

Символы: `Keyboard.Symbol name="command"`. Клавиши: `Keyboard.Key`. variant: primary|secondary.

## Import

```ts
import { Keyboard } from '@mosuk/ui/components/Keyboard';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `keyboard`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--keyboard-' as string]: '…' }}><Keyboard /></div>
```

### Good

```tsx
<Keyboard />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
