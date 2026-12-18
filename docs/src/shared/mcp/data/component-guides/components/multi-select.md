# MultiSelect — agent guide

## Назначение

Ввод значения: поле, select, upload. Связку label/hint — через fieldset/hint/typography снаружи поля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/MultiSelect';
```

## Анатомия

```tsx
import { X } from 'lucide-react';
import { ListBox } from 'mosuk-ui/components/ListBox';
import { MultiSelect } from 'mosuk-ui/components/MultiSelect';

<MultiSelect>
  <MultiSelect.Open>
    <MultiSelect.Input />
  </MultiSelect.Open>
  <MultiSelect.Chips>
    <MultiSelect.Chips.Chip>
      <X strokeWidth={2} />
    </MultiSelect.Chips.Chip>
  </MultiSelect.Chips>
  <MultiSelect.Popover>
    <ListBox>
      <ListBox.Item>
        <ListBox.Item.Indicator />
      </ListBox.Item>
    </ListBox>
  </MultiSelect.Popover>
</MultiSelect>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `multi-select` — Props и Example.
2. Значение через props feature; validation — снаружи или fieldset.
3. Не Typography внутри input/textarea.
4. `size`, `variant`, `isDisabled` на host поля.

## Встроенные стили / children

Host поля задаёт высоту, placeholder, focus. Без Typography внутри value.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { X } from 'lucide-react';
import { ListBox } from 'mosuk-ui/components/ListBox';
import { MultiSelect, useMultiSelect } from 'mosuk-ui/components/MultiSelect';

const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
];

function ChipsRow() {
  const { selected, labels } = useMultiSelect();

  return (
    <MultiSelect.Chips>
      {selected.map((id, index) => (
        <MultiSelect.Chips.Chip key={index} value={id}>
          {labels[id] ?? id}
          <X strokeWidth={2} />
        </MultiSelect.Chips.Chip>
      ))}
    </MultiSelect.Chips>
  );
}

export default function Example() {
  return (
    <MultiSelect defaultSelected={['msk']} placeholder='Города' keepMounted>
      <MultiSelect.Open className={classNames('w-72')}>
        <MultiSelect.Input />
      </MultiSelect.Open>

      <ChipsRow />

      <MultiSelect.Popover contentClassName={classNames('p-2')}>
        <ListBox>
          {cities.map((item, index) => (
            <ListBox.Item key={index} id={item.id} textValue={item.label}>
              {item.label}
              <ListBox.Item.Indicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </MultiSelect.Popover>
    </MultiSelect>
  );
}
```

## Anti-patterns

- Typography внутри input
- Дублирование height через size-* utilities
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/select` → `mosuk-ui/components/select`
