# Select — agent guide

## Назначение

Ввод значения: поле, select, upload. Связку label/hint — через fieldset/hint/typography снаружи поля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Select';
```

## Анатомия

```tsx
import { ListBox } from 'mosuk-ui/components/ListBox';
import { Select } from 'mosuk-ui/components/Select';

<Select>
  <Select.Open>
    <Select.Input />
  </Select.Open>
  <Select.Popover>
    <ListBox>
      <ListBox.Item />
    </ListBox>
  </Select.Popover>
</Select>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `select` — Props и Example.
2. Значение через props feature; validation — снаружи или fieldset.
3. Не Typography внутри input/textarea.
4. `size`, `variant`, `isDisabled` на host поля.

## Встроенные стили / children

Host поля задаёт высоту, placeholder, focus. Без Typography внутри value.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { ListBox } from 'mosuk-ui/components/ListBox';
import { Select } from 'mosuk-ui/components/Select';

const cities = [
  { id: 'msk', label: 'Москва' },
  { id: 'spb', label: 'Санкт-Петербург' },
  { id: 'kzn', label: 'Казань' },
];

export default function Example() {
  return (
    <Select defaultSelected={['msk']} placeholder='Город' keepMounted>
      <Select.Open className={classNames('w-64')}>
        <Select.Input />
      </Select.Open>
      <Select.Popover contentClassName={classNames('p-2')}>
        <ListBox>
          {cities.map((item, index) => (
            <ListBox.Item key={index} id={item.id}>
              {item.label}
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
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

- `components/multi-select` → `mosuk-ui/components/multi-select`
