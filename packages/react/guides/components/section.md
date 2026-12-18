# Section — agent guide

## Назначение

Вертикальный stack секции (`gap` в module CSS).

## Import

```ts
import { Section } from '@mosuk/ui/components/Section';
```

## Анатомия

```tsx
import { Section } from '@mosuk/ui/components/Section';

<Section>…</Section>
```

## Стилизация

- Публичный API: props на Section (`variant`, `orientation`, `size`…).
- Kit-owned CSS: нет публичных --* для override.
- **Не** задавать `--section-*` на родителе через `style`.

## Как собрать

1. `get_component_docs` kind `components` slug `section`.
2. Дерево из Anatomy без пропуска Viewport/Popup.
3. `className` — layout; палитра — props.

## Anti-patterns

- CSS variables override на обёртке
- Свой portal / один div вместо compound
- `disabled` вместо `isDisabled`
- `action-fill-*` на Open вместо Button

## Соседи

- overlay/layout из того же набора kit

