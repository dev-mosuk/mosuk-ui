---
name: styling
description: >-
  Applies CSS Layers, z-index, and mosuk-* classNames when writing or editing
  component styles. Use for *.module.css, index.css, styles/.
---

# styling

Rule: `.cursor/rules/styling.mdc` · README: [README.md](../../../README.md)

## Checklist

```
- [ ] @layer mosuk-ui { … }
- [ ] Logical @layer groups in module: Tokens | Component | Variant | Animation | Push — один блок на группу; не дробить Component по классам (.trigger/.content/.arrow)
- [ ] Variant hierarchy light/dark: primary заметнее secondary в обеих темах; dark surface primary=zinc-800, secondary=zinc-900 (не 900+800). Rule § «Variant hierarchy»
- [ ] z-index: 0–49 content, 50 popover/tooltip/context menu/chart tooltip, 100 drawer/dialog/toasts
- [ ] CSS tree: один host; states via nested &[data-*]/&:hover; children nested; no *With* / *Expanded module classes
- [ ] TSX: styles.host + data-* on DOM, not styles.hostWith…
- [ ] CSS props order: container first, blank line, then overflow → position → layout → size → spacing → type → background → border → shadow → filters → interaction → motion (blank line between groups)
- [ ] background / border / shadow — отдельные блоки; filters ≠ interaction ≠ motion
- [ ] font-size → var(--text-*); line-height → var(--leading-*) по схеме none/tight/snug/normal/relaxed/loose (не unitless); border-radius → var(--radius-*) / pill; не calc(var(--spacing)*N)
- [ ] TSX: classNames('mosuk-{feature}', 'group/{feature}', styles.{feature}, rest?.className) — host = camelCase имени feature, не styles.root
- [ ] container: {name} — первая декларация хоста, затем пустая строка. / inline-size только если ширина не от содержимого (слот родителя, width 100%, блочный stretch); fit-content и inline-flex по контенту — без типа. group на визуальном DOM-корне (Portal для drawer/dialog/popover; не headless Root)
- [ ] Feature `@utility` → legacy `{feature}/.partials/styles/utilities.css` или canonical `{Feature}/styles/utilities.css` + `@import` в `src/styles/utilities/components/styles.css` (или blocks/layout); module только consume
- [ ] CSS module — legacy `.partials/styles/styles.module.css`; canonical `{Feature}/styles/styles.module.css`
- [ ] Feature skeleton в components не добавляем; shimmer — core/skeleton, карта — yandex maps skeleton CSS
- [ ] Без CSS `!important` и Tailwind `!util` (`!flex`, `!p-4`, …) — только по явному запросу пользователя
```

## Эталон CSS

- Logical @layer groups: `src/components/button/.partials/styles/styles.module.css`, `src/components/popover/.partials/styles/styles.module.css` (см. rule § «Логические группы»)
- Colocated utilities + агрегатор: legacy `button/.partials/styles/utilities.css` или canonical `TextEditor/styles/utilities.css` → `src/styles/utilities/components/styles.css` (rule § «Colocated feature utilities»)
- Canonical module tree: `src/components/TextEditor/styles/styles.module.css`
- Variant hierarchy (light/dark): rule § «Variant hierarchy»; эталоны `input/`, `segment/`
- Structure / layers: `src/components/input-otp/.partials/styles/styles.module.css`
- Tree + property order: `src/components/chat/.partials/styles/styles.module.css` → `.composer`
