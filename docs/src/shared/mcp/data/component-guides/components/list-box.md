# ListBox — agent guide

## Назначение

Ввод значения: поле, select, upload. Связку label/hint — через fieldset/hint/typography снаружи поля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ListBox';
```

## Анатомия

```tsx
import { ListBox } from 'mosuk-ui/components/ListBox';

<ListBox>
  <ListBox.Item>
    <ListBox.Item.Indicator />
  </ListBox.Item>
</ListBox>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `list-box` — Props и Example.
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

export default function Example() {
  return (
    <ListBox defaultSelected={['published']} className={classNames('w-64')}>
      <ListBox.Item id='draft' textValue='Черновик'>
        Черновик
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='published' textValue='Опубликован'>
        Опубликован
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='archived' textValue='В архиве'>
        В архиве
        <ListBox.Item.Indicator />
      </ListBox.Item>
    </ListBox>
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
