# Specifications — agent guide

## Назначение

Specifications.Item.Term + Separator + Value. Не table для тех же данных.

## Import

```ts
import { Specifications } from '@mosuk/ui/components/Specifications';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `specifications`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--specifications-' as string]: '…' }}><Specifications /></div>
```

### Good

```tsx
<Specifications />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
