# ListBox

Импорт: `@mosuk/ui/components/ListBox`

Legacy (deprecated): `@mosuk/ui/components/list-box`.

```tsx
import { ListBox } from '@mosuk/ui/components/ListBox';
```

## Когда использовать

- Список опций с клавиатурой, highlight и single/multiple selection.
- Содержимое выпадающих `Select` / `MultiSelect` (часто внутри `Select.Overview.Popup`).
- Самостоятельный список без поля ввода (настройки, меню выбора).

Не дублируйте разметку option как кастомные `div` с onClick — используйте `ListBox.Item`.

## Anatomy

```tsx
import { ListBox } from '@mosuk/ui/components/ListBox';

<ListBox>
  <ListBox.Item>
    <ListBox.Item.Indicator />
  </ListBox.Item>
</ListBox>
```

- `ListBox` (`ListBox.ENUMS.Mode`, `ListBox.ENUMS.Variant`).
- `ListBox.Item` + `ListBox.Item.Indicator`.
- Хук `useListBox` (контекст выбора при кастомной композиции).

## Usage

```tsx
<ListBox
  selected={selected}
  onSelectChange={setSelected}
  mode='single'
  variant='ghost'
>
  {items.map((item, index) => (
    <ListBox.Item key={index} id={item.id} textValue={item.label}>
      {item.label}
      <ListBox.Item.Indicator />
    </ListBox.Item>
  ))}
</ListBox>
```

## Examples

### Single

```tsx
'use client';

import { ListBox } from '@mosuk/ui/components/ListBox';
import { useState } from 'react';

const items = [
  { id: 'a', label: 'Первый' },
  { id: 'b', label: 'Второй' },
];

export default function Example() {
  const [selected, setSelected] = useState<string[]>(['a']);

  return (
    <ListBox selected={selected} onSelectChange={setSelected} mode='single' className='w-48'>
      {items.map((item, index) => (
        <ListBox.Item key={index} id={item.id} textValue={item.label}>
          {item.label}
          <ListBox.Item.Indicator />
        </ListBox.Item>
      ))}
    </ListBox>
  );
}
```

### Multiple

```tsx
'use client';

import { ListBox } from '@mosuk/ui/components/ListBox';
import { useState } from 'react';

export default function Example() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <ListBox selected={selected} onSelectChange={setSelected} mode='multiple'>
      <ListBox.Item id='1' textValue='One'>
        One
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='2' textValue='Two'>
        Two
        <ListBox.Item.Indicator />
      </ListBox.Item>
    </ListBox>
  );
}
```

### Disabled item + empty

```tsx
'use client';

import { ListBox } from '@mosuk/ui/components/ListBox';

export default function Example() {
  return (
    <ListBox empty='Ничего не найдено' selected={[]} onSelectChange={() => {}}>
      <ListBox.Item id='x' isDisabled>
        Недоступно
      </ListBox.Item>
    </ListBox>
  );
}
```

### Variant + размер item

```tsx
'use client';

import { ListBox } from '@mosuk/ui/components/ListBox';

export default function Example() {
  return (
    <ListBox variant='outline' defaultSelected={['m']}>
      <ListBox.Item id='s' size={7}>
        Маленький
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='m' size={9}>
        Средний
        <ListBox.Item.Indicator />
      </ListBox.Item>
    </ListBox>
  );
}
```

## Styling

### Props вместо самодельных классов

| Уровень | Prop |
| --- | --- |
| ListBox | `variant`, `mode` |
| Item | `size`, `isDisabled`, `isActive` |

Утилиты: `list-box-variant-*`, `list-box-item-size-*` на item.

### data-*

ListBox и Item выставляют `data-variant`, `data-selected`, `data-disabled`, `data-highlighted` (см. реализацию item).

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--list-box-item-size-prop` | Prop `size` на `ListBox.Item` |
| `--list-box-item-size` | Утилита |
| `--list-box-variant` | Утилита на списке |
| `--list-box-item-bg` | Модуль / variant |
| `--list-box-item-bg-hover` | Модуль |
| `--list-box-item-bg-selected` | Модуль |
| `--list-box-item-border` | Модуль |
| `--list-box-item-border-hover` | Модуль |
| `--list-box-item-border-selected` | Модуль |
| `--list-box-item-color` | Модуль |
| `--list-box-item-color-hover` | Модуль |
| `--list-box-item-color-selected` | Модуль |

### className layout only

На `ListBox` — ширина, padding контейнера. Цвет пункта — `variant` / `ListBox.Item` props, не `text-primary` на каждом child.

## API

### ListBox

| Prop | Тип |
| --- | --- |
| `selected` | `string[] \| undefined` |
| `defaultSelected` | `string[] \| undefined` |
| `onSelectChange` | `(selected: string[]) => void` |
| `mode` | `'single' \| 'multiple'` |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline' \| 'ghost'` |
| `onAction` | `(id: string) => void` |
| `matches` | `(item: { id; textValue }) => boolean` |
| `onItemRegister` | callback регистрации |
| `empty` | `ReactNode` |
| `className` | `string \| undefined` |
| `children` | `ReactNode` |

Плюс `HTMLAttributes<HTMLUListElement>` кроме `defaultValue` / `onChange`.

### ListBox.Item

| Prop | Тип |
| --- | --- |
| `id` | `string` |
| `textValue` | `string \| undefined` |
| `size` | `number \| undefined` |
| `isDisabled` | `boolean \| undefined` |
| `isActive` | `boolean \| undefined` |
| `children` | `ReactNode` |
| `className` | `string \| undefined` |

### ListBox.Item.Indicator

| Prop | Тип |
| --- | --- |
| `children` | `ReactNode` |
| `className` | `string \| undefined` |

Наследует `HTMLAttributes<HTMLSpanElement>`.

### useListBox

`UseListBoxProps` — поля контекста (`selected`, `onSelectChange`, `mode`, …).

## Accessibility

- Список — `ul`; пункты с `textValue` для typeahead.
- Клавиатура: стрелки, Home/End, Enter/Space (см. хук).
- `isDisabled` на item блокирует выбор.

## Anti-patterns

### Bad

```tsx
<ListBox className='[--list-box-item-bg-selected:red]'>
  <ListBox.Item id='1' className='bg-blue-500 text-white'>
    Опция
  </ListBox.Item>
</ListBox>
```

### Good

```tsx
<ListBox variant='ghost' selected={ids} onSelectChange={setIds}>
  <ListBox.Item id='1' textValue='Опция'>
    Опция
    <ListBox.Item.Indicator />
  </ListBox.Item>
</ListBox>
```

Без parent `--list-box-item-*`. Всегда `id` на Item. Для a11y задавайте `textValue`, если children не plain text.