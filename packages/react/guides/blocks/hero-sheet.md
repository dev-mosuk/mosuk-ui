# HeroSheet — agent guide

## Назначение

Составной блок страницы из `blocks/`. Часто нужен Provider из `providers/`.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/blocks/HeroSheet';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `blocks` slug `hero-sheet` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. Styling host: `get_component_docs` и `dist/docs/.../overview.md` § Styling; `className` — только layout, без CSS vars на родителе.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Полный Example — `get_component_docs`.

```tsx
// см. get_component_docs kind `blocks` slug `hero-sheet`
```

## Anti-patterns

- Копия исходников @mosuk/ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/drawer` → `@mosuk/ui/components/drawer`
