# Separator — agent guide

## Назначение

Секция, карточка, разделитель — layout и поверхность без бизнес-логики.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Separator';
```

## Анатомия

```tsx
import { Separator } from 'mosuk-ui/components/Separator';

<Separator />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `separator` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Separator } from 'mosuk-ui/components/Separator';

export default function Example() {
  return (
    <div className={classNames('flex flex-col', 'w-full max-w-md', 'gap-3')}>
      <span className={classNames('text-sm', 'font-medium')}>
        Раздел настроек
      </span>
      <Separator />
      <span className={classNames('text-sm', 'text-gray-500', 'font-light')}>
        Separator делит блоки контента по горизонтали. По умолчанию
        orientation=horizontal и variant=primary.
      </span>
    </div>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/section` → `mosuk-ui/components/section`
