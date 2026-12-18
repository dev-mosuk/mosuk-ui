# Segment — agent guide

## Import

```ts
import { Segment } from '@mosuk/ui/components/Segment';
```

Legacy (deprecated): `@mosuk/ui/components/segment`.

## Анатомия

```tsx
<Segment value={v} onChange={setV}>
  <Segment.Button value="a">A</Segment.Button>
  <Segment.Separator />
  <Segment.Indicator />
</Segment>
```

## Как собрать

1. `get_component_docs` slug `segment`.
2. Controlled `value` / `onChange` или `defaultValue`.
3. `Segment.Indicator` обязателен для скользящей подложки.

## Запреты

- Не `--segment-*` на layout-wrapper.
- Не children у `Segment.Separator`.
- Не Toggle.Button внутри Segment.
- Не variant через className вместо prop.
- Не пустой `<Segment />` без Button.

## CSS variables

`--segment-bg`, `--segment-indicator-*` — kit по `variant`. Не на wrapper.

## Соседи

`Toggle` (плоский), `Button` в `Segment.Button`.

Полная документация: `packages/react/src/components/Segment/docs/overview.md`.