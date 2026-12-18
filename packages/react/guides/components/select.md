# Select — agent guide

## Назначение

Выпадающий выбор с полем. Опции в `ListBox` внутри popup.

## Import

```ts
import { Select } from '@mosuk/ui/components/Select';
import { ListBox } from '@mosuk/ui/components/ListBox';
```

## Анатомия

```tsx
<Select defaultSelected={['id']} placeholder="…" keepMounted>
  <Select.Open className="w-64">
    <Select.Input />
  </Select.Open>
  <Select.Overview>
    <Select.Overview.Popup>
      <ListBox>
        <ListBox.Item id="id" textValue="Label">Label</ListBox.Item>
      </ListBox>
    </Select.Overview.Popup>
  </Select.Overview>
</Select>
```

## Как собрать (агент)

1. `get_component_docs` slug `select`.
2. `selected` всегда `string[]`.
3. Search: `mode="search"`, `query`, `onQueryChange`, `matches` на ListBox.
4. `variant`/`size` на `Select.Open`.

## Стили

Нет `--select-*`. Список — `ListBox` variant. Popup: `--anchor-width` (Popover).

## Bad

```tsx
<Select><button>Open</button></Select>
```

## Good

Полная анатомия Open → Input, Overview → Popup → ListBox.Item с `id`.

## Anti-patterns

- `selected` как string
- Items без `id`
- Выдуманные CSS variables select