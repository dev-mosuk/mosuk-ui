# Checkbox — agent guide

## Назначение

Кликабельный control: кнопка, переключатель, слайдер. Бери kit, не `<button className={...}>` с нуля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Checkbox';
```

## Анатомия

```tsx
import { Checkbox } from 'mosuk-ui/components/Checkbox';

<Checkbox>
  <Checkbox.Indicator />
</Checkbox>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `checkbox` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Check } from 'lucide-react';
import { Checkbox } from 'mosuk-ui/components/Checkbox';
import { useState } from 'react';

export default function Example() {
  const [accepted, setAccepted] = useState(false);

  return (
    <label
      htmlFor='terms'
      className={classNames(
        'flex items-center gap-2',
        'cursor-pointer',
        'select-none',
      )}
    >
      <Checkbox
        id='terms'
        variant='outline'
        isSelected={accepted}
        onChange={setAccepted}
        isRequired
      >
        <Checkbox.Indicator>
          <Check strokeWidth={3} />
        </Checkbox.Indicator>
      </Checkbox>
      <span className={classNames('text-sm', 'font-light')}>
        Согласен с условиями
      </span>
    </label>
  );
}
```

## Anti-patterns

- Typography внутри кнопки
- shrink-0 на каждой иконке
- text-zinc-* вместо variant
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/switch` → `mosuk-ui/components/switch`
