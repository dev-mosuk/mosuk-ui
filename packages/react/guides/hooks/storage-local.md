# StorageLocal — agent guide

## Назначение

Читает context Provider. Без Provider в layout — не вызывать.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/hooks/StorageLocal';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `hooks` slug `storage-local` — Props и Example.
2. Убедись, что Provider смонтирован выше в дереве.
3. Вызывай hook только в client-компонентах под Provider.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Полный Example — `get_component_docs`.

```tsx
// см. get_component_docs kind `hooks` slug `storage-local`
```

## Anti-patterns

- Вызов hook вне Provider
- Копия исходников @mosuk/ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `services/storage-local` → `@mosuk/ui/services/storage-local`
