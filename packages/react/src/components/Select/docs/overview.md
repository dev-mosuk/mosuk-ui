# Select

Импорт: `@mosuk/ui/components/Select`

Legacy (deprecated): `@mosuk/ui/components/select`.

```tsx
import { Select } from '@mosuk/ui/components/Select';
```

## Когда использовать

- Выбор одной или нескольких опций из выпадающего списка с полем-триггером.
- Режим поиска по списку — `mode='search'` + `query` / `onQueryChange`.

Опции рендерятся через `ListBox` внутри popup. Для списка без поля — один `ListBox`. Для тегов и chips — `MultiSelect`.

## Anatomy

```tsx
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

<Select>
  <Select.Open>
    <Select.Input />
  </Select.Open>
  <Select.Overview>
    <Select.Overview.Popup>
      <ListBox>
        <ListBox.Item />
      </ListBox>
    </Select.Overview.Popup>
  </Select.Overview>
</Select>
```

Дополнительно: `useSelect`, `Select.ENUMS.Mode`.

## Usage

```tsx
<Select
  defaultSelected={['msk']}
  placeholder='Город'
  keepMounted
  isMultiple={false}
  onSelectChange={setSelected}
>
  <Select.Open className='w-64'>
    <Select.Input />
  </Select.Open>
  <Select.Overview>
    <Select.Overview.Popup>
      <ListBox>...</ListBox>
    </Select.Overview.Popup>
  </Select.Overview>
</Select>
```

`selected` — массив id (`string[]`), даже для single.

## Examples

### Single select

```tsx
'use client';

import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
];

export default function Example() {
  return (
    <Select defaultSelected={['msk']} placeholder='Город' keepMounted>
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup className={classNames('p-2')}>
          <ListBox>
            {cities.map((item, index) => (
              <ListBox.Item key={index} id={item.id} textValue={item.label}>
                {item.label}
                <ListBox.Item.Indicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}
```

### Search mode

```tsx
'use client';

import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';
import { useState } from 'react';

const items = [
  { id: '1', label: 'Альфа' },
  { id: '2', label: 'Бета' },
];

export default function Example() {
  const [query, setQuery] = useState('');

  return (
    <Select mode='search' query={query} onQueryChange={setQuery} placeholder='Поиск'>
      <Select.Open className={classNames('w-72')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup>
          <ListBox
            matches={(item) => item.textValue.toLowerCase().includes(query.toLowerCase())}
          >
            {items.map((item, index) => (
              <ListBox.Item key={index} id={item.id} textValue={item.label}>
                {item.label}
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}
```

### Multiple

```tsx
'use client';

import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

export default function Example() {
  return (
    <Select isMultiple defaultSelected={['a', 'c']} placeholder='Теги' keepMounted>
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup>
          <ListBox mode='multiple'>
            <ListBox.Item id='a'>A</ListBox.Item>
            <ListBox.Item id='b'>B</ListBox.Item>
            <ListBox.Item id='c'>C</ListBox.Item>
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}
```

### Disabled + empty popup

```tsx
'use client';

import { ListBox } from '@mosuk/ui/components/ListBox';
import { Select } from '@mosuk/ui/components/Select';

export default function Example() {
  return (
    <Select isDisabled placeholder='Недоступно'>
      <Select.Open>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup empty='Список пуст'>
          <ListBox />
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}
```

## Styling

### Props вместо самодельных классов

| Задача | Где |
| --- | --- |
| Размер/variant поля | `Select.Open`: `size`, `variant` (из InputGroup) |
| Плейсхолдер, выбор | `Select`: `placeholder`, `selected` |
| Пустой список | `Select.Overview.Popup`: `empty` |

Стили списка — `ListBox` `variant` / item `size`. Select `.module.css` в основном popup anchor (`--anchor-width`, `--input-bg-hover` при hover группы).

### data-*

Наследуются от `Popover` / `Input` / `ListBox` в слотах; на корне `Select` data-атрибутов нет.

### CSS variables (Select/styles)

| Переменная | Кто задаёт |
| --- | --- |
| `--anchor-width` | Popover positioning |
| `--available-height` | Popover flip |
| `--input-bg-hover` | Hover на Open/Input group |
| `--input-border-hover` | Hover border |

Не выдумывайте `--select-*` — их нет в kit.

### className layout only

`w-*` на `Select.Open` и popup; не перекрашивайте input utility-классами поверх `variant` Open.

## API

### Select

| Prop | Тип |
| --- | --- |
| `mode` | `'select' \| 'search'` |
| `keepMounted` | `boolean \| undefined` |
| `container` | Popover container |
| `placeholder` | `string \| undefined` |
| `selected` | `string[] \| undefined` |
| `defaultSelected` | `string[]` |
| `query` | `string \| undefined` |
| `defaultQuery` | `string` |
| `defaultOpen` | `boolean` |
| `isOpen` | `boolean \| undefined` |
| `isDisabled` | `boolean \| undefined` |
| `isMultiple` | `boolean` |
| `onOpenChange` | `(isOpen: boolean) => void` |
| `onSelectChange` | `(selected: string[]) => void` |
| `onQueryChange` | `(query: string) => void` |
| `children` | `ReactNode` |

### Select.Open

`Popover.Open.Props` (без `as`) + `variant`, `size` из InputGroup.

### Select.Input

`Input.Props` без `value` / `defaultValue` / `readOnly` / `isReadOnly` (управляется контекстом).

### Select.Overview

`Popover.Overview.Props`.

### Select.Overview.Popup

`Popover.Overview.Popup.Props` + `empty?: ReactNode`.

### useSelect

Контекст `SelectContextProps` (isOpen, selected, query, labels, …).

## Accessibility

- Триггер — поле ввода/кнопка в `Select.Open`; связывайте с `label`.
- Список — `ListBox` с клавиатурой; `textValue` на items.
- `isDisabled` блокирует открытие.

## Anti-patterns

### Bad

```tsx
<Select>
  <button className='border p-2'>Открыть</button>
  <motion.div>...</motion.div>
</Select>
```

### Good

```tsx
<Select placeholder='Выберите'>
  <Select.Open>
    <Select.Input />
  </Select.Open>
  <Select.Overview>
    <Select.Overview.Popup>
      <ListBox>...</ListBox>
    </Select.Overview.Popup>
  </Select.Overview>
</Select>
```

Без самодельных popup. Без `selected` как string — только `string[]`. Не пропускайте `ListBox.Item` `id`.