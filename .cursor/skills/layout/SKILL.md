---
name: layout
description: >-
  Creates mosuk-ui app-shell layout features in src/layout/{feature}/ (resizable).
  Use when building resizable panes or other app-shell layout primitives that are
  not leaf components or page blocks. When the API shape, public sub-parts, or
  exemplar are not named, ask one frontier round and wait before writing files.
---

# layout

Rule: `.cursor/rules/layout.mdc`

Новый feature:

```
{feature}/
├── index.ts
└── .partials/
    ├── styles/styles.module.css
    ├── components/{component.tsx, component.interface.ts, {part}/, {part}-{child}/}
    ├── constants/component.constants.ts
    ├── contexts/
    ├── providers/
    └── hooks/
```

Импорты `@/`. Публичный API — `{feature}/index.ts` → `mosuk-ui/layout/{feature}`. Leaf UI — `components/`; page blocks — `blocks/`; сюда только app-shell layout.

## 1. Факты

Эталон — `src/layout/resizable/`. Primitive — обычно vendor (`react-resizable-panels`) или нет. Публичные boolean/state — `is*` / `default*` / `on*Change` (components rule § Props naming); OwnProps order — § Props order; defaults только из `.partials/constants/` (§ Props defaults).

Это не вопросы пользователю.

Готово, когда названы эталон и primitive — или явно зафиксировано, что primitive нет.

## 2. Фронтир

Спросить только то, чего нет в запросе и нельзя вывести из кода. Один раунд, затем стоп: файлов в этом ходе нет.

Доставка — AskQuestion. Рекомендуемый вариант первым.

Спрашивать, если запрос это не закрыл: публичные sub-parts; controlled value; polymorphic `as`.

Готово, когда открытых решений не осталось.

## 3. Сборка

Открыть у эталона `index.ts`, root `component.tsx`, `component.interface.ts`, css и один sub-part. Повторить их форму. Стили — [styling/SKILL.md](../styling/SKILL.md). Export — [exports/SKILL.md](../exports/SKILL.md). Utilities stub → `src/styles/utilities/layout/styles.css`.

Готово, когда:

- public API только из `{feature}/index.ts`
- каждый part имеет `component.interface.ts`
- стили в `@layer mosuk-ui`
- импорты `@/`
- `.partials` импортируется только из этого feature
- `playgrounds/**` не трогали (только по явному запросу)
