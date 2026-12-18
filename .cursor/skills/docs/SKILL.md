---
name: docs
description: >-
  Docs-сайт (docs/): Content, PageArticle, Demo, эталон Button.
---

# Docs-сайт

Сайт документации пакета @mosuk/ui в `docs/`. Kit - то, что **показываем**; `shared/app` - чем **собираем** страницу.

## Перед разметкой

1. Прочитать эталон того же типа: overview / component / block.
2. Повторить композицию соседа, не выдумывать палитру и карточки.

## Эталоны

| Тип | Путь |
| --- | --- |
| Component docs | `docs/src/app/components/Button/` |
| Blocks | `docs/src/app/blocks/HeroSheet/` |
| Overview | `docs/src/app/overview/quick-start/` |

## Примитивы

| Роль | Что |
| --- | --- |
| Корень страницы | `Content` из `@/shared/app/components/…` |
| Шапка prev/next | `PageArticle` |
| Секция | kit `Section` |
| Текст | kit `Typography` (`h4`, шапка `p3` tertiary) |
| Preview + код | `Demo` / `Code` |
| Документируемый контрол | `@mosuk/ui/components/…` |

## Инварианты

- Один `Content` на страницу; после Main - Anatomy (`h4` + Code со слотами)
- Property-секции: `h4` + `Demo`/`Api` без длинных описаний
- Импорт только `@/` и `@mosuk/ui/…`
- `key={index}`; `// N. Заголовок` на русском в runtime
- Короткое `-` в UI-тексте; без `shrink-0` «на всякий случай»

## Agent-ready demos

- Canonical: `packages/react/src/{components,blocks,layout}/<Feature>/demo/*.md` + `docs/overview.md`
- Legacy: `.partials/demo/*.md` + `.partials/docs/`
- В demo markdown только `@mosuk/ui/...` imports — **запрещены** `dist/`, relative на сборку, `@kit-src`
- **`docs/overview.md` (kit-md)** — фиксированный порядок H2: Usage → Anatomy → Examples → Styling → API → Accessibility → Anti-patterns (см. `packages/react/AGENTS.md`, эталон `Button/docs/overview.md`)
- `scripts/build-docs` → `packages/react/dist/docs` (+ вшивает `demo/*.md`, `llms-full.txt`, `guides/*.md`)
- Docs-сайт: preview через `@mosuk/ui/...`; code — `readKitDemoFence` из kit `.md` (server `page.tsx`)
- MCP kit: `/api/kit`; primary docs = filesystem `packages/react/dist/docs`
- Blocks эталон: `@mosuk/ui/blocks/HeroSheet` (kebab `blocks/hero-sheet` deprecated)

### Anti-patterns

| Плохо | Хорошо |
| --- | --- |
| Props `color`/`tone` у Button | `variant` + `size` |
| `Typography` внутри Button/Chip | icon + text children |
| Свой `src/demo` на сайте как source | kit `demo/*.md` / `.partials/demo/*.md` |
| Demo `.tsx` с import на `../../dist` | fence в `.md` с `@mosuk/ui/...` |
