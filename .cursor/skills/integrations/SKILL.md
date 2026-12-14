---
name: integrations
description: >-
  Creates vendor SDK features in components/ and blocks/ (PascalCase UI) and
  providers/ (hyphenated SDK). Not a separate integrations/ tree.
---

# integrations (vendor features)

Rule: `.cursor/rules/integrations.mdc`

## Checklist

```
- [ ] Vendor UI (новый) → blocks/{Feature}/ или components/{Feature}/ — PascalCase role tree
- [ ] Vendor UI (legacy) → yandex-map/, tbank-terminal/ + .partials/
- [ ] SDK → providers/{hyphenated}/ (index.ts + .partials/)
- [ ] Нет src/integrations/ — только обычные слои
- [ ] Provider: contexts/ сосед provider (providers skill)
- [ ] Component: как components skill; @layer mosuk-ui
- [ ] Export: index.ts + namespace (subpath в dist — при следующем build)
```

## Куда класть

| Что | Legacy | Новый greenfield |
| --- | ------ | ---------------- |
| Yandex Maps UI | `src/blocks/yandex-map/` | `src/blocks/YandexMap/` |
| Yandex Maps SDK | `src/providers/yandex-map/` | hyphenated |
| T-Bank Terminal UI | `src/components/tbank-terminal/` | `src/components/TbankTerminal/` |
| T-Bank SDK | `src/providers/tbank/` | hyphenated |

## Эталоны

| Pattern | Path |
| ------- | ---- |
| UI + compound | `src/blocks/yandex-map/` (legacy layout) |
| Provider only | `src/providers/yandex-metrika/` |
| UI + provider pair | `tbank-terminal/` + `providers/tbank/` |