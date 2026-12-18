# Tooltip — agent guide

## Назначение

Краткая подсказка по hover/focus без модального слоя.

## Import

```ts
import { Tooltip } from '@mosuk/ui/components/Tooltip';
```

## Анатомия

```tsx
import { Tooltip } from '@mosuk/ui/components/Tooltip';

<Tooltip>
  <Tooltip.Open />
  <Tooltip.Content>
    <Tooltip.Content.Arrow />
  </Tooltip.Content>
</Tooltip>
```

## Стилизация

- Публичный API: `variant` на `Tooltip.Content`.
- Kit-owned CSS: --tooltip-bg, --tooltip-color, --tooltip-border, --tooltip-radius, --tooltip-shadow, --tooltip-variant.
- **Не** задавать `--tooltip-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `tooltip`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

