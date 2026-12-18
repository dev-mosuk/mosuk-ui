# Dialog — agent guide

## Назначение

Блокирующее модальное окно по центру.

## Import

```ts
import { Dialog } from '@mosuk/ui/components/Dialog';
```

## Анатомия

```tsx
import { Dialog } from '@mosuk/ui/components/Dialog';

<Dialog>
  <Dialog.Open />
  <Dialog.Viewport>
    <Dialog.Viewport.Backdrop />
    <Dialog.Viewport.Popup>
      <Dialog.Viewport.Popup.Header />
      <Dialog.Viewport.Popup.Body />
      <Dialog.Viewport.Popup.Footer />
    </Dialog.Viewport.Popup>
  </Dialog.Viewport>
</Dialog>
```

## Стилизация

- Публичный API: `variant` на `Dialog.Viewport.Popup`.
- Kit-owned CSS: --dialog-bg, --dialog-color, --dialog-border, --dialog-shadow, --dialog-variant, --bleed.
- **Не** задавать `--dialog-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `dialog`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

