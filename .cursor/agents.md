# mosuk-ui — принципы проекта

Документ для AI-агента и команды. Описывает **зачем** устроена библиотека так, а не иначе.
Детальные конвенции (CSS layers, файлы) — в [README.md](../README.md) в корне репозитория.

---

## Стек

React 19 · TypeScript · CSS Layers · @base-ui/react · classnames · lucide-react

Peer: react, react-dom, recharts (optional), `@tiptap/*` (optional, TextEditor), tailwindcss `^4` · Dev: Tailwind v4 (`@import "tailwindcss"` в `index.css`)

---

## DDD — разделение по слоям

mosuk-ui — **npm UI-библиотека**, не приложение. Упрощённый DDD: **компоненты отделены от инфраструктуры и утилит**.

```
src/
├── blocks/             → page blocks (HeroSheet/, …; legacy: hero-sheet/)
├── components/         → плоский список features (TextEditor/, …; legacy: button/)
├── providers/          → React context + SDK providers (toasts, yandex-map, tbank, …)
├── hooks/              → потребление providers / browser API
├── services/           → imperative API без React
├── utilities/          → pure formatters
└── styles/             → глобальные токены, theme
```

| Слой | Роль | Пример |
| ---- | ---- | ------ |
| **Blocks** | Составные UI-блоки страницы | `Breadcrumbs`, `YandexMap` |
| **Components** | Публичный UI, compound (в т.ч. vendor UI) | `InputOtp`, `Accordion`, `TBankTerminal` |
| **Providers** | Context + side effects / SDK | `ToastsProvider`, `YandexMapProvider` |
| **Hooks** | React-обёртки над context/API | `useToasts`, `useStorageLocal` |
| **Services** | Singleton / imperative | `toastsService` |
| **Utilities** | Pure functions | `formatPhone`, `formatPrice` |

### Маппинг CRM → mosuk-ui (исторический контекст)

| Было (CRM app) | Стало (mosuk-ui) |
| -------------- | ---------------- |
| `common/{domain}/components/` | `components/{feature}/` |
| `common/{domain}/hooks/` | `hooks/` (cross-cutting) |
| `shared/microservices/` | `providers/`, `services/` |
| `shared/app/providers/` | `providers/` |
| `app/(app)/.../.partials/` | legacy `{feature}/.partials/`; новый UI — role tree в корне feature (см. architecture rule) |
| `entities/`, CRUD hooks | **нет** — библиотека не знает API CRM |

### Правила DDD в этой библиотеке

1. **Feature = папка** плоско в слое; UI (`components/`, `blocks/`, `layout/`) — **PascalCase** для нового кода; infra (`hooks/`, `services/`, `providers/`) — hyphenated. Vendor UI → `blocks/` или `components/`, SDK → `providers/`.
2. **Приватная реализация** — не экспортировать internals; legacy хранит код в `.partials/`, новый — role-папки (`components/`, `styles/`, `constants/`, …) в корне feature.
3. **Паттерны папок** — `.partials/` legacy; `()` group (редко); `[]` dynamic (architecture rule). Product-варианты — PascalCase-соседи (`InputMask/`) или legacy kebab.
4. **Направление зависимостей:** `blocks` / `components` → `hooks` / `providers` / `utilities` / `services`. Не наоборот.
5. **Публичный API** — только через `index.ts` на уровне feature (см. exports rule).

---

## SOLID — как применяем в React-компонентах

### S — Single Responsibility

- Один файл — одна ответственность: root, sub-part, hook.
- Крупный UI → `components/{Feature}{Part}.tsx` + compound в `index.ts` (legacy: `.partials/components/`).

### O — Open/Closed

- Расширение через compound (`Object.assign`) и sub-components, не через раздувание props.
- Новый sub-part → файл `components/{Feature}{Part}.tsx` (legacy: папка под `.partials/`), не `if/else` в monolith.

### L — Liskov Substitution

- Polymorphic (`as`, `ElementType`) сохраняют контракт props.

### I — Interface Segregation

- Типы (новый код): `types/{Feature}.types.ts` — сводный файл props/context/hooks (эталон TextEditor). Legacy: `{Feature}.interface.ts` / `component.interface.ts`.
- Публичные boolean/state — `is*` / `has*` / `can*`; порядок OwnProps — § Props order; defaults из `constants/{Feature}*.constant.ts` (legacy: `.partials/constants/`). Детали — `.cursor/rules/components.mdc`.
- Feature hook (canonical): типы в `types/`; legacy — `hook.interface.ts` отдельно от `hook.ts`.

### D — Dependency Inversion

- UI зависит от hooks/services через context, не от DOM API напрямую в leaf-компонентах.
- Provider инжектит service (`toastsService.manager(...)`).

---

## Co-location и инкапсуляция

| Паттерн | Смысл |
| ------- | ----- |
| `.partials/` | Приватная реализация у корня feature; не импортировать извне |
| Provider + Context (4 файла) | Состояние без prop drilling |
| `index.ts` | Единственная точка публичного export feature |

---

## Принципы при генерации кода

1. **Минимальный diff** — не рефакторить соседний код без запроса.
2. **Эталон нового UI** — PascalCase role tree `src/components/TextEditor/` (`types/`, `enums/`, `components/`, …). Legacy правки — `input-otp/`, `popover/` по месту. Flat `button/` — только если правка самого button.
3. **Named exports** — везде; default только если требует внешний контракт.
4. **Импорты `@/`** везде в `src/`, включая `.partials/`. Публичный API соседнего feature — через его `index.ts`.
5. **Не over-engineer** — без лишних абстракций и преждевременных generic.
6. **Playgrounds** — `playgrounds/**` не создавать и не обновлять, пока пользователь явно не попросил.
7. **Build** — не запускать `npm run build` / `link:dist` после каждой правки. Только по явному запросу пользователя или перед publish. Для CRM-link — `npm run build:watch` (пользователь сам).
8. **`!important`** — CSS `!important` и Tailwind important-prefix (`!flex`, `!p-4`, …) не использовать, пока пользователь явно не попросил.

---

## Структура `.cursor/`

```
.cursor/
├── agents.md
├── rules/
│   ├── architecture.mdc     ← alwaysApply
│   ├── styling.mdc
│   ├── exports.mdc
│   ├── blocks.mdc           ← page blocks (hero-sheet, yandex-map)
│   ├── components.mdc       ← actions, display, overlays, texts, layouts, collections, navigation, forms
│   ├── integrations.mdc
│   ├── providers.mdc        ← app-level + sibling contexts/providers
│   ├── hooks.mdc
│   ├── services.mdc
│   └── utilities.mdc
└── skills/
    ├── architecture/SKILL.md
    ├── styling/SKILL.md
    ├── exports/SKILL.md
    ├── blocks/SKILL.md
    ├── components/SKILL.md
    ├── integrations/SKILL.md
    ├── providers/SKILL.md
    ├── hooks/SKILL.md
    ├── services/SKILL.md
    └── utilities/SKILL.md
```

| Что | Rule | Skill |
| --- | ---- | ----- |
| Паттерны `.` `()` `[]`, структура src | `.cursor/rules/architecture.mdc` | `.cursor/skills/architecture/SKILL.md` |
| CSS layers, z-index | `.cursor/rules/styling.mdc` | `.cursor/skills/styling/SKILL.md` |
| index.ts, namespace, package exports | `.cursor/rules/exports.mdc` | `.cursor/skills/exports/SKILL.md` |
| Page blocks | `.cursor/rules/blocks.mdc` | `.cursor/skills/blocks/SKILL.md` |
| Компоненты (все категории) | `.cursor/rules/components.mdc` | `.cursor/skills/components/SKILL.md` |
| Vendor UI/SDK (в components + providers) | `.cursor/rules/integrations.mdc` | `.cursor/skills/integrations/SKILL.md` |
| Providers + contexts (siblings) | `.cursor/rules/providers.mdc` | `.cursor/skills/providers/SKILL.md` |
| Hooks | `.cursor/rules/hooks.mdc` | `.cursor/skills/hooks/SKILL.md` |
| Services | `.cursor/rules/services.mdc` | `.cursor/skills/services/SKILL.md` |
| Utilities | `.cursor/rules/utilities.mdc` | `.cursor/skills/utilities/SKILL.md` |

---

## Эталоны

| Задача | Смотреть |
| ------ | -------- |
| Канонический компонент (новый) | `src/components/TextEditor/` |
| Legacy compound API | `src/components/input-otp/` |
| Page block | `src/blocks/hero-sheet/`, `src/blocks/yandex-map/` |
| Indicator sub-part | `src/components/checkbox/` |
| Deep compound folders | `src/components/popover/` |
| Deep portal behavior | `src/components/drawer/` |
| Shared state в `.partials` | `src/components/multi-select/` (`contexts/` + `providers/`) |
| Vendor UI / SDK provider | `src/blocks/yandex-map/`, `src/providers/tbank/` |
| Provider + service | `src/providers/toasts/` |
| Hook over context | `src/hooks/toasts/` |
| CSS layers | [README.md](../README.md) §1–3 |
