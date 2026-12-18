# Switch — agent guide

## Назначение

Кликабельный control: кнопка, переключатель, слайдер. Бери kit, не `<button className={...}>` с нуля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Switch';
```

## Анатомия

```tsx
import { Switch } from 'mosuk-ui/components/Switch';

<Switch>
  <Switch.Thumb />
</Switch>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `switch` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Switch } from 'mosuk-ui/components/Switch';
import { useState } from 'react';

export default function Example() {
  const [airplane, setAirplane] = useState(true);
  const [wifi, setWifi] = useState(true);

  return (
    <div className={classNames('flex flex-col gap-3', 'w-full max-w-80')}>
      <label
        htmlFor='airplane'
        className={classNames(
          'flex items-center justify-between gap-4',
          'cursor-pointer',
        )}
      >
        <span className={classNames('text-sm', 'font-light')}>Авиарежим</span>
        <Switch id='airplane' isSelected={airplane} onChange={setAirplane}>
          <Switch.Thumb />
        </Switch>
      </label>

      <label
        htmlFor='wifi'
        className={classNames(
          'flex items-center justify-between gap-4',
          'cursor-pointer',
        )}
      >
        <span className={classNames('text-sm', 'font-light')}>Wi-Fi</span>
        <Switch id='wifi' isSelected={wifi} onChange={setWifi}>
          <Switch.Thumb />
        </Switch>
      </label>
    </div>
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

- `components/checkbox` → `mosuk-ui/components/checkbox`
