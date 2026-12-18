# Accordion — agent guide

## Назначение

Секция, карточка, разделитель — layout и поверхность без бизнес-логики.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Accordion';
```

## Анатомия

```tsx
import { Accordion } from 'mosuk-ui/components/Accordion';

<Accordion>
  <Accordion.Item>
    <Accordion.Header />
    <Accordion.Content />
  </Accordion.Item>
</Accordion>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `accordion` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Accordion } from 'mosuk-ui/components/Accordion';

export default function Example() {
  return (
    <Accordion defaultValue={['description']}>
      <Accordion.Item value='description' className={classNames('py-4')}>
        <Accordion.Header>
          <span>Подробнее о товаре</span>
          <ChevronRight aria-hidden strokeWidth={2} className={classNames('size-4')} />
        </Accordion.Header>
        <Accordion.Content isShadow className={classNames('pt-1')}>
          <p>Каркас из массива, обивка съёмная.</p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/section` → `mosuk-ui/components/section`
