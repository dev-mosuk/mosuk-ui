# Kanban — agent guide

## Назначение

Списки, чат, таблицы — составные деревья; слоты не упрощай до одного div.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Kanban';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `kanban` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Полный Example — `get_component_docs`.

```tsx
// см. get_component_docs kind `components` slug `kanban`
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/sortable` → `mosuk-ui/components/sortable`
