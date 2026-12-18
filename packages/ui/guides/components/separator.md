# Separator — agent guide

## Назначение

Разделитель контента.

## Import

```ts
import { Separator } from '@mosuk/ui/components/Separator';
```

## Анатомия

```tsx
import { Separator } from '@mosuk/ui/components/Separator';

<Separator orientation="horizontal" variant="primary" />
```

## Стилизация

- Публичный API: props на Separator (`variant`, `orientation`, `size`…).
- Kit-owned CSS: --separator-color, --separator-orientation, --separator-variant.
- **Не** задавать `--separator-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `separator`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

