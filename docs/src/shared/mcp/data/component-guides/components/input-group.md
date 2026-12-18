# InputGroup — agent guide

## Назначение

Ввод значения: поле, select, upload. Связку label/hint — через fieldset/hint/typography снаружи поля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/InputGroup';
```

## Анатомия

```tsx
import { Input } from 'mosuk-ui/components/Input';
import { InputGroup } from 'mosuk-ui/components/InputGroup';

<InputGroup>
  <InputGroup.Prefix />
  <Input />
  <InputGroup.Postfix />
</InputGroup>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `input-group` — Props и Example.
2. Значение через props feature; validation — снаружи или fieldset.
3. Не Typography внутри input/textarea.
4. `size`, `variant`, `isDisabled` на host поля.

## Встроенные стили / children

Host поля задаёт высоту, placeholder, focus. Без Typography внутри value.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Search } from 'lucide-react';
import { Input } from 'mosuk-ui/components/Input';
import { InputGroup } from 'mosuk-ui/components/InputGroup';

export default function Example() {
  return (
    <InputGroup size={9} variant='outline' className='w-72'>
      <InputGroup.Prefix>
        <Search strokeWidth={1.5} />
      </InputGroup.Prefix>
      <Input placeholder='Поиск' />
    </InputGroup>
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

- `components/input` → `mosuk-ui/components/input`
