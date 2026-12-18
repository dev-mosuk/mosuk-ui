# ProgressBar — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ProgressBar';
```

## Анатомия

```tsx
import { ProgressBar } from 'mosuk-ui/components/ProgressBar';

<ProgressBar>
  <ProgressBar.Indicator />
</ProgressBar>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `progress-bar` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { ProgressBar } from 'mosuk-ui/components/ProgressBar';

export default function Example() {
  return (
    <ProgressBar
      value={48}
      size={2}
      aria-label='Загрузка'
      className={classNames('w-64')}
    >
      <ProgressBar.Indicator />
    </ProgressBar>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/progress-circle` → `mosuk-ui/components/progress-circle`
