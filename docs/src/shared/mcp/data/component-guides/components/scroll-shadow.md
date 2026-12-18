# ScrollShadow — agent guide

## Назначение

Секция, карточка, разделитель — layout и поверхность без бизнес-логики.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ScrollShadow';
```

## Анатомия

```tsx
import { ScrollShadow } from 'mosuk-ui/components/ScrollShadow';

<ScrollShadow />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `scroll-shadow` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { ScrollShadow } from 'mosuk-ui/components/ScrollShadow';

const lines = Array.from({ length: 12 }, (_, index) => `Строка ${index + 1}`);

export default function Example() {
  return (
    <ScrollShadow className={classNames('w-64', 'h-40')}>
      <ul className={classNames('flex flex-col gap-2', 'p-3')}>
        {lines.map((line, index) => (
          <li key={index} className={classNames('text-sm', 'font-light')}>
            {line}
          </li>
        ))}
      </ul>
    </ScrollShadow>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/section` → `mosuk-ui/components/section`
