# MultiSelect — agent guide

## Назначение

Множественный выбор + chips в поле + query.

## Import

```ts
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';
import { ListBox } from '@mosuk/ui/components/ListBox';
```

## Анатомия

```tsx
<MultiSelect selected={ids} onSelectChange={setIds}>
  <MultiSelect.Open>
    <MultiSelect.Chips>
      <MultiSelect.Chips.Chip value={id}>{label}</MultiSelect.Chips.Chip>
    </MultiSelect.Chips>
    <MultiSelect.Input />
  </MultiSelect.Open>
  <MultiSelect.Overview>
    <MultiSelect.Overview.Popup>
      <ListBox mode="multiple" />
    </MultiSelect.Overview.Popup>
  </MultiSelect.Overview>
</MultiSelect>
```

## Как собрать (агент)

1. `get_component_docs` slug `multi-select`.
2. Chip: `value` обязателен; стили через Button props.
3. `size` на MultiSelect, `variant` на Open.

## Стили

Нет `--multi-select-*`. Chips = Button.

## Bad

```tsx
{ids.map((id) => <span className="chip" key={id} />)}
```

## Good

`MultiSelect.Chips.Chip` для каждого id.

## Anti-patterns

- Самодельные chip div
- Select без chips для multi-tags
- Typography внутри Chip вместо текста