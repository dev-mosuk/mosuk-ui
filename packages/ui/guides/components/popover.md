# Popover — agent guide

## Назначение

Панель по клику: меню, компактная форма.

## Import

```ts
import { Popover } from '@mosuk/ui/components/Popover';
```

## Анатомия

```tsx
import { Popover } from '@mosuk/ui/components/Popover';

<Popover>
  <Popover.Open />
  <Popover.Close />
  <Popover.Overview>
    <Popover.Overview.Popup />
  </Popover.Overview>
</Popover>
```

## Стилизация

- Публичный API: props на Popover.Overview.Popup (`variant`, `orientation`, `size`…).
- Kit-owned CSS: --popover-bg, --popover-color, --popover-border, --popover-radius, --popover-shadow, --popover-variant.
- **Не** задавать `--popover-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `popover`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

