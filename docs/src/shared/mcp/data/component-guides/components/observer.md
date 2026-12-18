# Observer — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Observer';
```

## Анатомия

```tsx
import { Observer } from 'mosuk-ui/components/Observer';

<Observer />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `observer` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Observer } from 'mosuk-ui/components/Observer';
import { useEffect, useRef, useState } from 'react';

export default function Example() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<HTMLElement | null>(null);
  const [hits, setHits] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const target = observerRef.current;

    if (!root || !target) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        setHits((value) => value + 1);
      },
      { root, threshold: 0 },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={classNames('overflow-y-auto', 'h-64')}>
      <div className={classNames('relative', 'min-h-[200%]')}>
        <span>Пересечений: {hits}</span>
        <Observer ref={observerRef} />
      </div>
    </div>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- —
