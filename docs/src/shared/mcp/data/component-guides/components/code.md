# Code — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Code';
```

## Анатомия

```tsx
import { Code } from 'mosuk-ui/components/Code';

<Code />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `code` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Code } from 'mosuk-ui/components/Code';
import { ThemeProvider } from 'mosuk-ui/providers/Theme';

export default function Example() {
  return (
    <ThemeProvider>
      <Code
        language='tsx'
        code={`import { Button } from 'mosuk-ui/components/Button';

export default function Example() {
  return (
    <Button size={8} variant='primary'>
      В корзину
    </Button>
  );
}`}
      />
    </ThemeProvider>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/typography` → `mosuk-ui/components/typography`
