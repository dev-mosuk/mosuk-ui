---
name: architecture
description: >-
  Applies global naming, folder patterns (. ( ) [ ]), and file structure when
  creating artifacts in src/. Use when naming files, folders, exports.
---

# architecture

Rule: `.cursor/rules/architecture.mdc`

## Checklist

```
- [ ] UI features (components/blocks/layout): PascalCase папка; infra hooks/services/providers: hyphenated
- [ ] Новый feature: types/, enums/, components/ ({Feature}.tsx + parts), styles/, constants/, contexts/, hooks/
- [ ] Legacy kebab + .partials — не создавать для нового кода
- [ ] Sub-parts: components/{Feature}{Part}.tsx (legacy: {part}-{child}/ под .partials)
- [ ] Типы: types/{Feature}.types.ts; enums/enums/{Feature}.enums.ts; суффиксы .constant.ts, .context.ts, .provider.tsx, use*.hook.ts
- [ ] Export: named через index.ts feature
- [ ] Imports: `@/` везде в `src/`; потребитель — @mosuk/ui/components/{Feature}
- [ ] Public booleans → `is*` / `has*` / `can*` (components rule § Props naming)
- [ ] OwnProps order → § Props order; defaults → constants/{Feature}*.constant.ts (§ Props defaults)
- [ ] playgrounds/** — не трогать, пока пользователь явно не попросил
```

## Паттерны папок

| Маркер | Когда |
| ------ | ----- |
| `.partials/` | legacy kit UI; новый UI feature — не использовать |
| `(autosize)/` | редкая группа в `src/`, не часть export-имени |
| `[id]/` | dynamic/param (если появится) |

Product-level варианты — PascalCase-соседи: `InputMask/`, `SliderCell/`.

## Куда класть

| Что | Путь |
| --- | ---- |
| UI component | `components/{Feature}/` |
| Page block | `blocks/{Feature}/` (HeroSheet, YandexMap) |
| App-shell layout | `layout/{Feature}/` (Resizable) |
| Vendor UI | `blocks/` или `components/{Feature}/` |
| App / SDK provider | `providers/{feature}/` (hyphenated) |
| Hook | `hooks/{feature}/` или `{Feature}/hooks/` |
| Service | `services/{feature}/` |
| Utility | `utilities/{domain}/` |

## Sub-skills

| Слой | Skill |
| ---- | ----- |
| Blocks | [blocks/SKILL.md](../blocks/SKILL.md) |
| Layout | [layout/SKILL.md](../layout/SKILL.md) |
| Components | [components/SKILL.md](../components/SKILL.md) |
| Integrations | [integrations/SKILL.md](../integrations/SKILL.md) |
| Styling | [styling/SKILL.md](../styling/SKILL.md) |
| Exports | [exports/SKILL.md](../exports/SKILL.md) |
| Providers | [providers/SKILL.md](../providers/SKILL.md) |
| Hooks | [hooks/SKILL.md](../hooks/SKILL.md) |
| Services | [services/SKILL.md](../services/SKILL.md) |
| Utilities | [utilities/SKILL.md](../utilities/SKILL.md) |

## Эталоны

- Canonical UI tree: `src/components/TextEditor/`
- API (legacy paths): `src/components/input-otp/`, `src/components/popover/`, `src/components/drawer/`
- Block: `src/blocks/HeroSheet/`, `src/blocks/yandex-map/` (legacy)
- Layout: `src/layout/resizable/`
- Provider: `src/providers/toasts/`
- Hook: `src/hooks/toasts/`, `src/hooks/storage-local/`