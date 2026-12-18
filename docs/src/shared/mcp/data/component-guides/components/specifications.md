# Specifications — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Specifications';
```

## Анатомия

```tsx
import { Specifications } from 'mosuk-ui/components/Specifications';

<Specifications>
  <Specifications.Item>
    <Specifications.Item.Term />
    <Specifications.Item.Separator />
    <Specifications.Item.Value />
  </Specifications.Item>
</Specifications>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `specifications` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Specifications } from 'mosuk-ui/components/Specifications';

export default function Example() {
  return (
    <Specifications className={classNames('w-full max-w-xl')}>
      <Specifications.Item>
        <Specifications.Item.Term>Артикул</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>MSK-1042</Specifications.Item.Value>
      </Specifications.Item>
      <Specifications.Item>
        <Specifications.Item.Term>Материал</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>Массив дуба</Specifications.Item.Value>
      </Specifications.Item>
      <Specifications.Item>
        <Specifications.Item.Term>Гарантия</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>12 месяцев</Specifications.Item.Value>
      </Specifications.Item>
    </Specifications>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/typography` → `mosuk-ui/components/typography`
