# Select

Import: `mosuk-ui/components/select` (+ `list-box` for items)

```tsx
import { Select } from 'mosuk-ui/components/Select';
import { ListBox } from 'mosuk-ui/components/ListBox';
```

## Usage

Compound: `Select` → `Select.Open` / `Select.Input` → `Select.Overview` → `ListBox.Item`.

```tsx
<Select defaultSelected={['msk']} placeholder='Город' keepMounted>
  <Select.Open className='w-64'>
    <Select.Input />
  </Select.Open>
  <Select.Overview>
    <Select.Overview.Popup className='p-2'>
      <ListBox>
        {cities.map((item, index) => (
          <ListBox.Item key={index} id={item.id}>
            {item.label}
          </ListBox.Item>
        ))}
      </ListBox>
    </Select.Overview.Popup>
  </Select.Overview>
</Select>
```

## Anti-patterns

- Do not flatten Overview into a plain `div` list.
- Prefer `ListBox.Item` ids over ad-hoc option markup.
