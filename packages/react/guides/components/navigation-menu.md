# NavigationMenu — agent guide

## Назначение

Хедер сайта с mega-menu viewport.

## Import

```ts
import { NavigationMenu } from '@mosuk/ui/components/NavigationMenu';
```

## Анатомия

```tsx
import { NavigationMenu } from '@mosuk/ui/components/NavigationMenu';

<NavigationMenu>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Open />
      <NavigationMenu.Content />
    </NavigationMenu.Item>
  </NavigationMenu.List>
  <NavigationMenu.Viewport />
</NavigationMenu>
```

## Стилизация

- Публичный API: props на NavigationMenu.Overview.Popup (`variant`, `orientation`, `size`…).
- Kit-owned CSS: --navigation-menu-bg, --navigation-menu-color, --navigation-menu-border, --navigation-menu-radius, --navigation-menu-shadow, --navigation-menu-variant.
- **Не** задавать `--navigation-menu-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `navigation-menu`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

