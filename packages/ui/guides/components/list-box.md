# ListBox — agent guide

## Назначение

Список опций, keyboard, single/multiple. В Select/MultiSelect popup или standalone.

## Import

```ts
import { ListBox } from '@mosuk/ui/components/ListBox';
```

## Анатомия

```tsx
<ListBox selected={sel} onSelectChange={setSel} mode="single">
  <ListBox.Item id="a" textValue="Alpha">
    Alpha
    <ListBox.Item.Indicator />
  </ListBox.Item>
</ListBox>
```

## Как собрать (агент)

1. `get_component_docs` slug `list-box`.
2. Каждый Item: обязательный `id`, `textValue` для a11y.
3. `variant` на ListBox, `size` на Item.

## Стили

`--list-box-item-bg*`, `--list-box-item-size-prop` — модуль. Не parent overrides.

## Bad

```tsx
<ListBox.Item onClick={...}>No id</ListBox.Item>
```

## Good

```tsx
<ListBox.Item id="x" textValue="X">X <ListBox.Item.Indicator /></ListBox.Item>
```

## Anti-patterns

- Пункты без `id`
- `--list-box-item-bg-selected` на wrapper
- div-список вместо ListBox в Select popup