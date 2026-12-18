# Counter — agent guide

## Назначение

Текст страницы: заголовки, подписи, muted copy. Не вкладывай в Button/Input как стилизатор.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Counter';
```

## Анатомия

```tsx
import { Counter } from 'mosuk-ui/components/Counter';

<Counter />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `counter` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Используй `type`, `variant`, `isMuted`, `isTruncate` на Typography. Не оборачивай кнопки ради отступов.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Counter } from 'mosuk-ui/components/Counter';
import { useEffect, useState } from 'react';

export default function Example() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((current) => (current >= 12 ? 3 : current + 1));
    }, 1600);

    return () => window.clearInterval(id);
  }, []);

  return <Counter className={classNames('text-2xl')} value={count} />;
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/hint` → `mosuk-ui/components/hint`
