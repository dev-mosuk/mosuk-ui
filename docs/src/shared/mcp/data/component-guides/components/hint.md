# Hint — agent guide

## Назначение

Текст страницы: заголовки, подписи, muted copy. Не вкладывай в Button/Input как стилизатор.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Hint';
```

## Анатомия

```tsx
import { Hint } from 'mosuk-ui/components/Hint';

<Hint />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `hint` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Используй `type`, `variant`, `isMuted`, `isTruncate` на Typography. Не оборачивай кнопки ради отступов.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Info } from 'lucide-react';
import { Hint } from 'mosuk-ui/components/Hint';

export default function Example() {
  return (
    <Hint color='primary'>
      <Info aria-hidden strokeWidth={2} />
      Укажите телефон в формате +7 999 123-45-67
    </Hint>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/typography` → `mosuk-ui/components/typography`
