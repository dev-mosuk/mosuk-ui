# Markdown — agent guide

## Назначение

Текст страницы: заголовки, подписи, muted copy. Не вкладывай в Button/Input как стилизатор.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Markdown';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `markdown` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Используй `type`, `variant`, `isMuted`, `isTruncate` на Typography. Не оборачивай кнопки ради отступов.

## Пример

Полный Example — `get_component_docs`.

```tsx
// см. get_component_docs kind `components` slug `markdown`
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/typography` → `mosuk-ui/components/typography`
