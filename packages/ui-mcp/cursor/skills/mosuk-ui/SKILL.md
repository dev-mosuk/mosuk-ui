---
name: mosuk-ui
description: >-
  Сборка экрана на @mosuk/ui (кнопки, формы, оверлеи, блоки). Use when writing
  app UI that imports @mosuk/ui. Not for editing the kit package itself.
---

# mosuk-ui

Композиция kit: поле, строка идентичности, тулбар, empty, одна primary. Полные экраны приложения — MCP next-js. Рецепты: `get_docs recipes/field.md` и соседние `recipes/row.md`, `recipes/toolbar.md`, `recipes/empty.md`.

## Когда читать

Любой JSX/CSS, где появляется `@mosuk/ui`. Правки репозитория `mosuk-ui` (`packages/ui`) — этот skill не применять.

## Порядок MCP

Сервер `@mosuk/ui` / `@mosuk/ui-mcp`:

1. `list_components` или `get_component` — import path.
2. `get_component_guide(kind, slug)` перед кодом.
3. `get_component_docs` — Props и Example.
4. При стилях: `get_component_styles` и `get_docs` на `DESIGN.md` / `COMPOSITION.md`.
5. `get_kit_rules` — если сомнение в импорте или имени prop.

stdio: `npx -y @mosuk/ui-mcp@latest`. HTTP: `https://ui.mosuk.ru/mcp`.

## Импорты

```ts
import { Button } from '@mosuk/ui/components/Button';
import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';
```

Только subpath: `@mosuk/ui/{components|blocks|providers|hooks|services|layout}/{Feature}`. Legacy kebab (`components/button`, `blocks/hero-sheet`) в новом коде не использовать.

## Props

Порядок: данные → `is*` / `has*` / `can*` → `default*` → `on*` → `className` последним. Вариант — enum (`variant`), не `isPrimary`.

```tsx
<Button variant="primary" isDisabled onClick={onSave} className={className}>
  Сохранить
</Button>
```

## Children

Tier 1–2 (Button, Chip, Toggle / Segment / Tabs / Empty button): иконка + текст, без `Typography` внутри, без `shrink-0` / `size-*` на svg. Сложные compound (Table, Drawer, Chat) — только слоты из `get_component_docs`, без своих обёрток. Полный контракт children — `get_docs` `COMPOSITION.md`.

## Стили

Один раз подключить `index.css` кита после Tailwind, слой `mosuk-ui`. Токены `var(--spacing)`, `var(--text-*)`, `var(--radius-*)`, `var(--color-*)` — не сырой px и не `font-size` через `calc(var(--spacing) * N)`. Host не перестилизовывать классами, которые уже задаёт CSS module. Полный текст — `get_docs` `DESIGN.md`.

## Где жить состоянию

`*Provider` в root layout, `use*` внутри дерева, `*Service` снаружи. Leaf — `components`, страница-блок — `blocks`, оболочка — `layout`.

## Чего не делать

Выдуманный subpath, копипаста из `node_modules/@mosuk/ui`, `cn` / `cva` вместо `classnames` на границе с китом, правка `.partials`.
