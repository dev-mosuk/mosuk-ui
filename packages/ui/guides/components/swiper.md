# Swiper — agent guide

## Назначение

Swiper.Slide + Prev/Next/Navigation. modules из swiper.

## Import

```ts
import { Swiper } from '@mosuk/ui/components/Swiper';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `swiper`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--swiper-' as string]: '…' }}><Swiper /></div>
```

### Good

```tsx
<Swiper />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
