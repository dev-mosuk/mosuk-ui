# Observer — agent guide

## Назначение

Sticky/aside колонка (TOC).

## Import

```ts
import { Observer } from '@mosuk/ui/components/Observer';
```

## Анатомия

```tsx
import { Observer } from '@mosuk/ui/components/Observer';

<Observer as="aside">…</Observer>
```

## Стилизация

- Публичный API: props на Observer (`variant`, `orientation`, `size`…).
- Kit-owned CSS: нет публичных --* для override.
- **Не** задавать `--observer-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `observer`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

