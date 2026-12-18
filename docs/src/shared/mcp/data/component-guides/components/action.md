# Action — agent guide

## Назначение

Кликабельный control: кнопка, переключатель, слайдер. Бери kit, не `<button className={...}>` с нуля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Action';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `action` — Props и Example.
2. Children: иконка + текст без Typography (см. COMPOSITION.md § Button).
3. `variant`, `size`, `format`, `press` вместо utility на children.

## Встроенные стили / children

См. **COMPOSITION.md** (Tier 1–2). Host задаёт font-size и svg; не Typography внутри action-host.

## Пример

Полный Example — `get_component_docs`.

```tsx
// см. get_component_docs kind `components` slug `action`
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
