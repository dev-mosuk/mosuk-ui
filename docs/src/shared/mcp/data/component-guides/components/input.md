# Input — agent guide

## Назначение

Ввод значения: поле, select, upload. Связку label/hint — через fieldset/hint/typography снаружи поля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Input';
```

## Анатомия

```tsx
import { Input } from 'mosuk-ui/components/Input';

<Input />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `input` — Props и Example.
2. Значение через props feature; validation — снаружи или fieldset.
3. Не Typography внутри input/textarea.
4. `size`, `variant`, `isDisabled` на host поля.

## Встроенные стили / children

Host поля задаёт высоту, placeholder, focus. Без Typography внутри value.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Input } from 'mosuk-ui/components/Input';
import { useState } from 'react';

export default function Example() {
  const [value, setValue] = useState('');

  return (
    <Input
      type='email'
      size={9}
      variant='outline'
      placeholder='name@mosuk.ru'
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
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

- `components/input-group` → `mosuk-ui/components/input-group`
- `components/textarea` → `mosuk-ui/components/textarea`
