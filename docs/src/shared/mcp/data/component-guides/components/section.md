# Section — agent guide

## Назначение

Секция, карточка, разделитель — layout и поверхность без бизнес-логики.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Section';
```

## Анатомия

```tsx
import { Section } from 'mosuk-ui/components/Section';

<Section />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `section` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Section } from 'mosuk-ui/components/Section';

export default function Example() {
  return (
    <Section className={classNames('w-full max-w-md')}>
      <span className={classNames('text-sm', 'font-medium')}>
        Настройки профиля
      </span>
      <span className={classNames('text-sm', 'text-gray-500', 'font-light')}>
        Section - колонка с фиксированным gap. Собирайте блоки контента
        без ручных отступов между детьми.
      </span>
      <span className={classNames('text-sm', 'font-light')}>
        Имя, email и аватар
      </span>
    </Section>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/typography` → `mosuk-ui/components/typography`
