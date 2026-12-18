# ScrollShadow — agent guide

## Назначение

Скролл с fade по краям.

## Import

```ts
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';
```

## Анатомия

```tsx
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';

<ScrollShadow orientation="vertical" size={40}>{children}</ScrollShadow>
```

## Стилизация

- Публичный API: props на ScrollShadow (`variant`, `orientation`, `size`…).
- Kit-owned CSS: --scroll-shadow-color, --scroll-shadow-size, --scroll-shadow-size-prop, --scroll-shadow-orientation, --scroll-shadow-variant, --scroll-shadow-start-fade, --scroll-shadow-end-fade, --scroll-shadow-offset, --scroll-shadow-scrollbar.
- **Не** задавать `--scroll-shadow-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `scroll-shadow`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

