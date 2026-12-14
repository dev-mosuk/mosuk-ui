---
name: blocks
description: >-
  Creates mosuk-ui page blocks in src/blocks/{Feature}/ (HeroSheet, YandexMap).
  Use when building page-level UI blocks that are not leaf components. When the
  API shape, public sub-parts, or exemplar are not named, ask one frontier
  round and wait before writing files.
---

# blocks

Rule: `.cursor/rules/blocks.mdc`

Новый feature (role tree — эталон `src/components/TextEditor/`):

```
{Feature}/
├── index.ts
├── types/
├── enums/
├── components/
├── styles/
├── constants/
├── contexts/
├── hooks/
└── …
```

Legacy: `hero-sheet/`, `yandex-map/` + `.partials/`.

Импорты `@/`. Публичный API — `mosuk-ui/blocks/{Feature}`. Leaf UI — в `components/`; сюда только составные блоки страницы.

## 1. Факты

Эталон поведения — `src/blocks/hero-sheet/` или `src/blocks/yandex-map/`. Primitive — поиск в `@base-ui/react`. Props — components rule § Props naming / order / defaults (`constants/{Feature}*.constant.ts`).

Это не вопросы пользователю.

Готово, когда названы эталон и primitive — или явно зафиксировано, что primitive нет.

## 2. Фронтир

Один раунд AskQuestion при неясных sub-parts или controlled API. Папки и алиас — факты.

Готово, когда открытых решений не осталось.

## 3. Сборка

Новый код — PascalCase tree как в blocks.mdc. Legacy правки — по соседу в `src/blocks/{legacy}/`.

Стили — [styling/SKILL.md](../styling/SKILL.md). Export — [exports/SKILL.md](../exports/SKILL.md).

Готово, когда:

- public API только из `{Feature}/index.ts`
- стили в `@layer mosuk-ui`
- импорты `@/`
- `playgrounds/**` не трогали (только по явному запросу)