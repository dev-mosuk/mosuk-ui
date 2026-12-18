# NavigationMenu — agent guide

## Назначение

Шаги, табы, сегменты — переключение контекста; active state через props kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/NavigationMenu';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `navigation-menu` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Полный Example — `get_component_docs`.

```tsx
// см. get_component_docs kind `components` slug `navigation-menu`
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/popover` → `mosuk-ui/components/popover`
