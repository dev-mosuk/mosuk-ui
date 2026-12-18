# Breadcrumbs — agent guide

## Назначение

Цепочка навигации; size/variant как у Button.

## Import

```ts
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';
```

## Анатомия

```tsx
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';

<Breadcrumbs>
  <Breadcrumbs.Button />
  <Breadcrumbs.Icon />
</Breadcrumbs>
```

## Стилизация

- Публичный API: props на Breadcrumbs (`variant`, `orientation`, `size`…).
- Kit-owned CSS: нет публичных --* для override.
- **Не** задавать `--breadcrumbs-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `breadcrumbs`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

