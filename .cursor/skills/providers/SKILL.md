---
name: providers
description: >-
  Creates app-level React providers in src/providers/ (toasts, yandex-map,
  tbank) and component-local providers/contexts. Vendor SDK → providers/.
---

# providers

Rule: `.cursor/rules/providers.mdc`

## Checklist

```
- [ ] contexts/ и provider — соседние иерархии (не providers/context/)
- [ ] App-level: {feature}/index.ts + .partials/ (provider.tsx, contexts/)
- [ ] Component-local: .partials/contexts/ + .partials/providers/ при отдельном слое
- [ ] index.ts: thin wrapper + export namespace {Name} { export type Props }
- [ ] useEffect: inject service (toastsService.manager) + cleanup где нужно
- [ ] Context value: methods + state (useMemo где нужно)
- [ ] Hook — отдельно; import context из contexts/, не из provider index
- [ ] CSS: @layer mosuk-ui, provider.module.css optional
- [ ] Boolean fields в provider/context — `is*` / `has*` / `can*` (components rule § Props naming)
```

## App-level структура

```
{feature}/
├── index.ts
└── .partials/
    ├── provider.tsx
    ├── provider.interface.ts
    ├── provider.module.css      ← optional
    ├── contexts/
    │   ├── context.ts
    │   └── context.interface.ts
    └── {sub}/                   ← optional UI (ToastList)
```

## Component-local

```
.partials/
├── contexts/
│   ├── context.ts
│   └── context.interface.ts
└── providers/                   ← если отдельный provider-слой
    ├── provider.tsx
    └── provider.interface.ts
```

Shared state → `contexts/`. Отдельный provider-слой → `providers/`. Не вкладывать context в `providers/`.

## Эталоны

| Scope | Path |
| ----- | ---- |
| App + service | `src/providers/toasts/` |
| External SDK | `src/providers/yandex-map/`, `src/providers/tbank/` |
| Component-local split | `src/components/multi-select/.partials/{contexts,providers}/` |
