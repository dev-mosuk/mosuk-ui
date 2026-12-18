---
name: blocks
description: >-
  Creates @mosuk/ui page blocks in src/blocks/{Feature}/ (HeroSheet, YandexMap).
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
├── enums/
├── components/          # {Feature}.tsx + parts; props в том же файле
├── styles/
├── constants/
├── contexts/
├── hooks/
├── docs/                # markdown для агентов / build-docs
├── demo/*.md            # примеры с import @mosuk/ui/... (не dist/, не .tsx runtime)
└── …
```

Эталон: `src/blocks/HeroSheet/`. Legacy ещё: `yandex-map/` + `.partials/`.  
Deprecated import: `@mosuk/ui/blocks/hero-sheet` → используй `@mosuk/ui/blocks/HeroSheet`.

Импорты `@/`. Публичный API — `@mosuk/ui/blocks/{Feature}`. Leaf UI — в `components/`; сюда только составные блоки страницы.

## 1. Факты

Эталон поведения — `src/blocks/HeroSheet/` (canonical) или `src/blocks/yandex-map/` (legacy). Primitive — поиск в `@base-ui/react`. Props — в `components/*.tsx` (без `*.interface.ts`); defaults — `constants/{Feature}*.constant.ts`.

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