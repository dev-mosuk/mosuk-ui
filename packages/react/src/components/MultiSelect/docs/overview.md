# MultiSelect

Импорт: `@mosuk/ui/components/MultiSelect`

Legacy (deprecated): `@mosuk/ui/components/multi-select`.

```tsx
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';
```

## Когда использовать

- Множественный выбор с чипами выбранных значений в поле.
- Поиск/фильтр по строке (`query` / `onQueryChange`) вместе с выбором.

Одиночный select — `Select`. Список без поля — `ListBox`.

## Anatomy

```tsx
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';

<MultiSelect>
  <MultiSelect.Open>
    <MultiSelect.Input />
    <MultiSelect.Chips>
      <MultiSelect.Chips.Chip />
    </MultiSelect.Chips>
  </MultiSelect.Open>
  <MultiSelect.Overview>
    <MultiSelect.Overview.Popup>
      <ListBox mode='multiple' />
    </MultiSelect.Overview.Popup>
  </MultiSelect.Overview>
</MultiSelect>
```

`useMultiSelect` — контекст.

## Usage

Управление: `selected` / `onSelectChange` (`string[]`), опционально `query` / `onQueryChange`. Chips рендерьте из `selected` с `value={id}` на Chip.

## Examples

### Chips + list

```tsx
'use client';

import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';
import { useState } from 'react';

const options = [
  { id: 'ui', label: 'UI' },
  { id: 'api', label: 'API' },
];

export default function Example() {
  const [selected, setSelected] = useState<string[]>(['ui']);

  return (
    <MultiSelect selected={selected} onSelectChange={setSelected} placeholder='Теги' keepMounted>
      <MultiSelect.Open className={classNames('w-80')}>
        <MultiSelect.Chips>
          {selected.map((id, index) => {
            const label = options.find((o) => o.id === id)?.label ?? id;

            return (
              <MultiSelect.Chips.Chip key={index} value={id}>
                {label}
              </MultiSelect.Chips.Chip>
            );
          })}
        </MultiSelect.Chips>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup>
          <ListBox mode='multiple' selected={selected} onSelectChange={setSelected}>
            {options.map((item, index) => (
              <ListBox.Item key={index} id={item.id} textValue={item.label}>
                {item.label}
                <ListBox.Item.Indicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </MultiSelect.Overview.Popup>
      </MultiSelect.Overview>
    </MultiSelect>
  );
}
```

### Controlled query

```tsx
'use client';

import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';
import { useState } from 'react';

export default function Example() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <MultiSelect
      query={query}
      onQueryChange={setQuery}
      selected={selected}
      onSelectChange={setSelected}
    >
      <MultiSelect.Open>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup>
          <ListBox
            mode='multiple'
            matches={(item) => item.textValue.includes(query)}
          >
            <ListBox.Item id='a' textValue='alpha'>
              alpha
            </ListBox.Item>
          </ListBox>
        </MultiSelect.Overview.Popup>
      </MultiSelect.Overview>
    </MultiSelect>
  );
}
```

### size + disabled

```tsx
'use client';

import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';

export default function Example() {
  return (
    <MultiSelect isDisabled placeholder='Выключено' size={8}>
      <MultiSelect.Open>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup>
          <ListBox mode='multiple' />
        </MultiSelect.Overview.Popup>
      </MultiSelect.Overview>
    </MultiSelect>
  );
}
```

### keepMounted

```tsx
'use client';

import { ListBox } from '@mosuk/ui/components/ListBox';
import { MultiSelect } from '@mosuk/ui/components/MultiSelect';

export default function Example() {
  return (
    <MultiSelect keepMounted defaultSelected={['x']}>
      <MultiSelect.Open>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup>
          <ListBox mode='multiple'>
            <ListBox.Item id='x'>X</ListBox.Item>
          </ListBox>
        </MultiSelect.Overview.Popup>
      </MultiSelect.Overview>
    </MultiSelect>
  );
}
```

## Styling

### Props вместо самодельных классов

`size` на `MultiSelect`; `variant` / `size` на `MultiSelect.Open`. Chip — `Button` props (`variant`, `size`), не кастомный chip-div.

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--anchor-width` | Popover в popup |
| `--available-height` | Popover flip |

Нет `--multi-select-*` токенов.

### className layout only

Ширина на Open; chips row — flex в разметке, не глобальные overrides.

## API

### MultiSelect

| Prop | Тип |
| --- | --- |
| `size` | `number \| undefined` |
| `keepMounted` | `boolean \| undefined` |
| `container` | Popover.Props['container'] |
| `placeholder` | `string \| undefined` |
| `selected` | `string[] \| undefined` |
| `defaultSelected` | `string[] \| undefined` |
| `query` | `string \| undefined` |
| `defaultQuery` | `string \| undefined` |
| `defaultOpen` | `boolean \| undefined` |
| `isOpen` | `boolean \| undefined` |
| `isDisabled` | `boolean \| undefined` |
| `onOpenChange` | `(isOpen: boolean) => void` |
| `onSelectChange` | `(selected: string[]) => void` |
| `onQueryChange` | `(query: string) => void` |
| `children` | `ReactNode` |

### MultiSelect.Open

`Omit<Popover.Open.Props<'div'>,'as'> & Pick<InputGroup.Props,'variant'|'size'>`.

### MultiSelect.Input

`Omit<Input.Props<'input'>,'value'|'defaultValue'|'readOnly'|'isReadOnly'>`.

### MultiSelect.Chips

`MultiSelectChipsProps` — см. `component.interface.ts` (layout).

### MultiSelect.Chips.Chip

`Omit<Button.Props,'children'> & { value: string; children?: ReactNode }`.

### MultiSelect.Overview

`Popover.Overview.Props`.

### MultiSelect.Overview.Popup

`Popover.Overview.Popup.Props`.

### useMultiSelect

`UseMultiSelectProps` — контекст.

## Accessibility

- Поле ввода + chips: удаление chip не должно ломать focus trap popup.
- `ListBox` в popup с `textValue` и multiple mode.
- `isDisabled` на корне.

## Anti-patterns

### Bad

```tsx
<MultiSelect>
  {selected.map((id) => (
    <span key={id} className='rounded bg-blue-500 px-2' onClick={...}>
      {id}
    </span>
  ))}
</MultiSelect>
```

### Good

```tsx
<MultiSelect selected={selected} onSelectChange={setSelected}>
  <MultiSelect.Open>
    <MultiSelect.Chips>
      {selected.map((id, index) => (
        <MultiSelect.Chips.Chip key={index} value={id}>
          {label}
        </MultiSelect.Chips.Chip>
      ))}
    </MultiSelect.Chips>
    <MultiSelect.Input />
  </MultiSelect.Open>
  ...
</MultiSelect>
```

Без самодельных chip-div. Без `Typography` внутри Chip вместо текста. Без выдуманных CSS variables.