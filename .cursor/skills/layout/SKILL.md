---
name: layout
description: >-
  Creates @mosuk/ui app-shell layout features in src/layout/{Feature}/ (Resizable).
  Use when building resizable panes or other app-shell layout primitives that are
  not leaf components or page blocks. When the API shape, public sub-parts, or
  exemplar are not named, ask one frontier round and wait before writing files.
---

# layout

Rule: `.cursor/rules/layout.mdc`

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

Legacy: `resizable/` + `.partials/`.

Импорты `@/`. Публичный API — `@mosuk/ui/layout/{Feature}`. Leaf UI — `components/`; page blocks — `blocks/`.

## 1. Факты

Эталон — `src/layout/resizable/`. Primitive — обычно `react-resizable-panels`. Props — components rule § Props naming / order / defaults.

Это не вопросы пользователю.

## 2. Фронтир

Один раунд AskQuestion при неясных sub-parts. Папки и алиас — факты.

## 3. Сборка

Новый код — PascalCase tree. Legacy — по соседу в `resizable/`.

Стили — [styling/SKILL.md](../styling/SKILL.md). Export — [exports/SKILL.md](../exports/SKILL.md).

Готово, когда:

- public API только из `{Feature}/index.ts`
- стили в `@layer mosuk-ui`
- импорты `@/`
- `playgrounds/**` не трогали (только по явному запросу)