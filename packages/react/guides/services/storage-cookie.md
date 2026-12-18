# StorageCookie — agent guide

## Назначение

Imperative API вне React (ответ API, не из render). Provider должен быть смонтирован.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/services/StorageCookie';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `services` slug `storage-cookie` — Props и Example.
2. Не вызывай из render без необходимости — только обработчики, effects, route handlers.
3. Provider того же feature должен быть в приложении.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Полный Example — `get_component_docs`.

```tsx
// см. get_component_docs kind `services` slug `storage-cookie`
```

## Anti-patterns

- Копия исходников @mosuk/ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `hooks/storage-cookie` → `@mosuk/ui/hooks/storage-cookie`
