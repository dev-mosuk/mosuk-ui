# Drawer — agent guide

## Назначение

Sheet с края экрана, часто mobile.

## Import

```ts
import { Drawer } from '@mosuk/ui/components/Drawer';
```

## Анатомия

```tsx
import { Drawer } from '@mosuk/ui/components/Drawer';

<Drawer>
  <Drawer.Open />
  <Drawer.Viewport>
    <Drawer.Viewport.Backdrop />
    <Drawer.Viewport.Popup>
      <Drawer.Viewport.Popup.Header />
      <Drawer.Viewport.Popup.Body />
    </Drawer.Viewport.Popup>
  </Drawer.Viewport>
</Drawer>
```

## Стилизация

- Публичный API: props на Drawer.Viewport.Popup (`variant`, `orientation`, `size`…).
- Kit-owned CSS: --drawer-bg, --drawer-color, --drawer-border, --drawer-shadow, --drawer-variant, --drawer-direction, --drawer-swipe-progress, --drawer-swipe-movement-x/y, --bleed.
- **Не** задавать `--drawer-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `drawer`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

