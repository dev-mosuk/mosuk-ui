# Action — agent guide

## Import

```ts
import { Action } from '@mosuk/ui/components/Action';
```

Legacy (deprecated): `@mosuk/ui/components/action`.

## Анатомия

```tsx
<Action press="scale" className="action-fill-zinc-100 rounded-lg p-3">
  {children}
</Action>
```

## Как собрать

1. `get_component_docs` slug `action`.
2. `press` / `animation` на host; фон — `action-fill-*` + layout в `className`.
3. CTA с `variant` — это `Button`, не `Action`.

## Запреты

- Не `--action-press` / `--action-press-scale-inset` на родителе.
- Не `disabled` — `isDisabled`.
- Не выдумывать `variant` у Action.
- Не дублировать Button для простого submit.
- Не Typography-only children без семантики клика у `as='div'`.

## CSS variables

`--action-press`, `--action-press-scale-inset`, `--press-x/y` — из kit CSS фичи Action. Не задавать на родителе.

## Соседи

`Button` для CTA; `Card` + `Action` для кликабельных плиток.

Полная документация: `packages/react/src/components/Action/docs/overview.md`.