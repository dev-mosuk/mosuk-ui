---
name: components
description: >-
  Creates @mosuk/ui UI in src/components/{Feature}/: actions (TextEditor/Tiptap,
  InputOtp, checkbox), display (image, empty), overlays (drawer, dialog),
  popover, texts, collections, navigation (stepper), segment, toggle, forms.
  Use when building components or deep compound on @base-ui/react. Page blocks
  → blocks skill. When the API shape, public sub-parts, or exemplar are not
  named, ask one frontier round and wait before writing files.
---

# components

Rule: `.cursor/rules/components.mdc`

Новый feature (canonical) — эталон `src/components/TextEditor/`:

```
{Feature}/
├── index.ts
├── types/{Feature}.types.ts
├── enums/{Feature}.enums.ts
├── components/{Feature}.tsx + {Feature}{Part}.tsx
├── styles/styles.module.css + utilities.css
├── constants/{Feature}*.constant.ts
├── contexts/
├── hooks/
├── providers/   (при need)
├── utilities/   (при need)
├── docs/overview.md
└── demo/main.md          # tsx fence, только @mosuk/ui/...
```

Legacy kebab + `.partials/` — мигрировать к PascalCase + flat (DoD в корневом `AGENTS.md`); не scaffold нового в kebab.

Импорты `@/`. Публичный API — `{Feature}/index.ts` → `@mosuk/ui/components/{Feature}`. Kebab shim `{kebab}.ts` deprecated. Feature `{Name}Skeleton` не создаём. Идиома, z-index и карта эталонов — в правиле.

Vendor UI (Yandex Maps, T-Bank) — `components/` или `blocks/`; SDK — `providers/`. См. [integrations/SKILL.md](../integrations/SKILL.md).

## 1. Факты

Роль (actions / overlays / …) — из правила (логическая, не папка). **Раскладка нового кода** — `TextEditor/`. **Поведение compound** — legacy `popover/`, `drawer/`, `input-otp/`. Primitive — `@base-ui/react` или иной headless (Tiptap для TextEditor). Публичные boolean/state — `is*` / `default*` / `on*Change` (§ Props naming); OwnProps order — § Props order; defaults — `constants/{Feature}*.constant.ts` (§ Props defaults). DOM-имена наружу не экспортировать.

Это не вопросы пользователю.

Готово, когда названы роль, эталон и primitive — или явно зафиксировано, что primitive нет.

## 2. Фронтир

Спросить только то, чего нет в запросе и нельзя вывести из кода. Один раунд, затем стоп: файлов в этом ходе нет.

Доставка — AskQuestion. Рекомендуемый вариант первым. Вопрос сформулирован так, что согласие с ним закрывает ветку:

```
❓ Q1 — <решение>: <тело, варианты>
➡️ <рекомендация>
```

Спрашивать, если запрос это не закрыл:

- публичные sub-parts
- какой primitive, если подходят несколько
- controlled value, если неочевидно
- polymorphic `as` или фиксированный тег

Папки, алиас, имя файла, z-index и порядок `classNames` — факты. Их не спрашивать.

Запрос, который уже закрывает фронтир, шаг пропускает. Пример: «InputOtp на `@base-ui/react/otp-field`, части Root и Input».

Готово, когда открытых решений не осталось.

## 3. Сборка

Для **нового** кода: дерево как `TextEditor/`; compound-файлы в `components/`. Для **legacy** правок: `index.ts`, `component.tsx`, css, sub-part под `.partials/`.

Глубокий compound (новый): `PopoverOverviewPopup.tsx`, не `overview-popup/`. Legacy эталон папок — `src/components/popover/`.

Стили — [styling/SKILL.md](../styling/SKILL.md). Export — [exports/SKILL.md](../exports/SKILL.md). Provider внутри feature — [providers/SKILL.md](../providers/SKILL.md).

Готово, когда:

- public API только из `{Feature}/index.ts`
- типы parts/context/hooks покрыты в `types/{Feature}.types.ts` (отдельный `.interface.ts` на каждый part не обязателен)
- публичные boolean/state — `is*` / `has*` / `can*` (маппинг на Base UI внутри `.tsx`; § Props naming)
- OwnProps order по § Props order; defaults из `constants/` (§ Props defaults)
- стили в `@layer mosuk-ui`
- импорты `@/`
- internals feature не импортируются снаружи пакета
- `playgrounds/**` не трогали (только по явному запросу)