# Resizable — agent guide

## Назначение

Две и более панели с перетаскиваемым разделителем (`react-resizable-panels`).

## Import

```ts
import { Resizable, usePanelRef, useGroupRef } from '@mosuk/ui/layout/Resizable';
```

## Анатомия

```tsx
<Resizable>
  <Resizable.Panel defaultSize={50} />
  <Resizable.Handle />
  <Resizable.Panel />
</Resizable>
```

## Стилизация

- `--resizable-handle-color`, `--resizable-handle-color-active` — только module CSS / тема.
- Не задавать `--resizable-*` через `style` на Group.
- Размеры — props Panel, не CSS variables.

## Как собрать

1. `get_component_docs` kind `layout` slug `resizable`.
2. `isDisabled` на Group вместо `disabled`.
3. `className` — высота/ширина контейнера.

## Anti-patterns

- Кастомный splitter без Handle
- Override handle color через parent CSS variables
- Панель без `defaultSize` / `minSize` при сложном layout

## Соседи

- `layout` docs route `/layout/Resizable`