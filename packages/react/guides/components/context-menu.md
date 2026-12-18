# ContextMenu — agent guide

## Назначение

Меню по правому клику / long press.

## Import

```ts
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';
```

## Анатомия

```tsx
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';

<ContextMenu>
  <ContextMenu.Open />
  <ContextMenu.Overview>
    <ContextMenu.Overview.Popup />
  </ContextMenu.Overview>
  <ContextMenu.Separator />
</ContextMenu>
```

## Стилизация

- Публичный API: props на ContextMenu.Overview.Popup (`variant`, `orientation`, `size`…).
- Kit-owned CSS: --context-menu-bg, --context-menu-color, --context-menu-border, --context-menu-radius, --context-menu-shadow, --context-menu-separator, --context-menu-variant.
- **Не** задавать `--context-menu-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `context-menu`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

