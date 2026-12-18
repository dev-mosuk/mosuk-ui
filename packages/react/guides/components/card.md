# Card — agent guide

## Назначение

Плитка с тенью, кликом, shimmer.

## Import

```ts
import { Card } from '@mosuk/ui/components/Card';
```

## Анатомия

```tsx
import { Card } from '@mosuk/ui/components/Card';

<Card variant="primary" press="scale">{children}</Card>
```

## Стилизация

- Публичный API: props на Card (`variant`, `orientation`, `size`…).
- Kit-owned CSS: --card-bg, --card-color, --card-border, --card-radius, --card-shadow, --card-press, --card-muted, --card-variant, --card-animation, --card-press.
- **Не** задавать `--card-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `card`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

