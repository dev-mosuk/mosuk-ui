# ButtonActions — agent guide

## Назначение

Кликабельный control: кнопка, переключатель, слайдер. Бери kit, не `<button className={...}>` с нуля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ButtonActions';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `button-actions` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Полный Example — `get_component_docs`.

```tsx
// см. get_component_docs kind `components` slug `button-actions`
```

## Anti-patterns

- Typography внутри кнопки
- shrink-0 на каждой иконке
- text-zinc-* вместо variant
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/button` → `mosuk-ui/components/button`
