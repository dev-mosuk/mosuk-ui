# Accordion — agent guide

## Назначение

Раскрывающиеся секции (FAQ, характеристики). Compound: Item → Header + Content.

## Import

```ts
import { Accordion } from '@mosuk/ui/components/Accordion';
```

## Анатомия

```tsx
<Accordion>
  <Accordion.Item value="id">
    <Accordion.Header />
    <Accordion.Content />
  </Accordion.Item>
</Accordion>
```

## Стилизация (критично)

- Фон панели: `Accordion.Content` prop `variant` (`primary` | `secondary` | `tertiary`).
- Fade при скролле панели: `isShadow` на `Accordion.Content`.
- Все `--accordion-*` — **kit-owned** (`styles.module.css`, utilities). Не задавать на родителе через `style`.
- Нет публичных `--accordion-item-*` — не изобретать.

## Как собрать

1. `get_component_docs` slug `accordion` — полный API.
2. Иконка в Header — `aria-hidden`.
3. `className` — только layout; цвет панели — `variant`.

## Пример

```tsx
<Accordion.Content variant="secondary" isShadow>
  {children}
</Accordion.Content>
```

## Anti-patterns

- `style={{ ['--accordion-content-bg']: '…' }}` на обёртке
- Выдуманные `--accordion-item-*`
- `disabled` вместо `isDisabled`
- Один div вместо Item/Header/Content

## Соседи

- `components/section` — статическая секция без collapse
- `components/tabs` — взаимоисключающие панели