# Toggle — agent guide

## Import

```ts
import { Toggle } from '@mosuk/ui/components/Toggle';
```

Legacy (deprecated): `@mosuk/ui/components/toggle`.

## Анатомия

```tsx
<Toggle value={v} onChange={setV}>
  <Toggle.Button value="grid">Сетка</Toggle.Button>
  <Toggle.Indicator />
</Toggle>
```

## Как собрать

1. `get_component_docs` slug `toggle`.
2. `Toggle.Button` + обязательный `value`; в конце `Toggle.Indicator`.
3. `variant` / `size` на корне, не на wrapper с CSS vars.

## Запреты

- Не `--toggle-*` на родителе страницы.
- Не сырой `<button>` внутри вместо `Toggle.Button`.
- Не Typography внутри кнопок.
- Не путать с `Segment` (залитый трек).
- Не выдумывать слоты кроме `Button` / `Indicator`.

## CSS variables

`--toggle-indicator-*`, `--toggle-color` — в module CSS. `--active-tab-*` пишет `Toggle.Indicator` на себя.

## Соседи

`Segment` (трек), `Tabs` (панели), `Button` внутри `Toggle.Button`.

Полная документация: `packages/react/src/components/Toggle/docs/overview.md`.