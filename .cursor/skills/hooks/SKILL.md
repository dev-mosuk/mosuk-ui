---
name: hooks
description: >-
  Creates React hooks in src/hooks/ or {Feature}/hooks/ (canonical) /
  {feature}/.partials/hooks/ (legacy). Use for context consumers, browser
  storage wrappers.
---

# hooks

Rule: `.cursor/rules/hooks.mdc`

## Checklist

```
- [ ] App-level: {feature}/index.ts + .partials (flat hook.ts или constants/enums/hooks/utilities — см. hooks.mdc)
- [ ] UI feature-local (canonical): {Feature}/hooks/use*.hook.ts; типы в types/{Feature}.types.ts
- [ ] Naming: use{Name} → Use{Name}Props; infra feature — hyphenated flat
- [ ] Context hook: import context из contexts/, guard throw обязателен
- [ ] UI hooks: re-export с {Feature}/index.ts (+ namespace use{Name} при need)
- [ ] Без JSX (кроме rare render hooks — избегать)
- [ ] Без axios/SWR — это concern приложения-потребителя
- [ ] Side effects — в provider; hook читает context/state
- [ ] Boolean fields в options/return — `is*` / `has*` / `can*` (components rule § Props naming)
```

## Context hook template

```ts
export function useToasts(): UseToastsProps {
  const context = useContext(ToastsContext);
  if (!context) {
    throw new Error('useToasts must be used within <ToastsProvider>');
  }
  return context;
}
```

## Расположение

| Scope | Path |
| ----- | ---- |
| App-level | `src/hooks/{feature}/` |
| Component-local (canonical) | `{Feature}/hooks/` |
| Component-local (legacy) | `{feature}/.partials/hooks/` |

## Эталоны

- Context (app): `src/hooks/toasts/`
- Browser API: `src/hooks/storage-local/`
- Feature-local canonical: `src/components/TextEditor/hooks/` + `TextEditor/index.ts`
- Feature-local legacy: `src/components/stepper/.partials/hooks/`