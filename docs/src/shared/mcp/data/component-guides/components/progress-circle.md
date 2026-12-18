# ProgressCircle — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ProgressCircle';
```

## Анатомия

```tsx
import { ProgressCircle } from 'mosuk-ui/components/ProgressCircle';

<ProgressCircle>
  <ProgressCircle.Indicator />
</ProgressCircle>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `progress-circle` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { ProgressCircle } from 'mosuk-ui/components/ProgressCircle';

export default function Example() {
  return (
    <ProgressCircle value={64} size={12} aria-label='Загрузка'>
      <ProgressCircle.Indicator />
    </ProgressCircle>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/progress-bar` → `mosuk-ui/components/progress-bar`
