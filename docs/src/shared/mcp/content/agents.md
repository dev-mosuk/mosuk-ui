# AGENTS.md - mosuk-ui

Контракт библиотеки. Куда класть экран в Next-приложении, этот текст не описывает.

MCP: `https://ui.mosuk.ru/api/mcp`

## Стек

React 19 · TypeScript · Tailwind · пакет `mosuk-ui`.

CSS kit подключают один раз (`mosuk-ui` / `index.css` по контракту пакета).

## Импорты

Только subpath feature:

```ts
import { Button } from 'mosuk-ui/components/Button';
import { Breadcrumbs } from 'mosuk-ui/components/Breadcrumbs';
import { Chip } from 'mosuk-ui/components/Chip';
import { Table } from 'mosuk-ui/components/Table';
import { HeroSheet } from 'mosuk-ui/blocks/HeroSheet';
import { ToastsProvider } from 'mosuk-ui/providers/Toasts';
import { useToasts } from 'mosuk-ui/hooks/Toasts';
import { toastsService } from 'mosuk-ui/services/Toasts';
```

Исходники kit не копировать в `src/` приложения.

Compound: `Drawer.Portal`, типы через namespace (`Button.Props` / как в docs feature).

Каталог MCP собран из `mosuk-ui`, установленного на этом хосте. Если названной фичи нет в `list_components` или `get_component`, её может уже быть в npm проекта. Проверить `node_modules/mosuk-ui`: `exports` в `package.json` и папки `components`, `blocks`, `providers`, `hooks`, `services`. Импорт брать оттуда.

## Слои kit

| Слой | Когда |
| --- | --- |
| `components/` | leaf UI |
| `blocks/` | составной блок из каталога blocks |
| `providers/` | публичный Provider на root |
| `hooks/` | чтение context, нужен provider |
| `services/` | imperative API вне React |

Публичного subpath `contexts/` нет. В приложение его не импортировать и исходники kit в `src/` не копировать.

Пакет на MCP-хосте: **1.0.27** (см. `package.json`). Subpath `utilities/` нет. `breadcrumbs` — `components/breadcrumbs`, не `blocks/breadcrumbs`. `HeroSheet` — `blocks/HeroSheet` (legacy kebab `blocks/hero-sheet` deprecated), не `components/…`.

Triad: Provider в layout, `use*` в UI, `*Service` снаружи дерева.

## Исходники пакета

Context и provider внутри пакета — соседние иерархии. Provider зависит от context. `providers/context/` устарело. Уже лежащий `…/context/` (stepper, toasts и другие нетронутые фичи) остаётся, пока фичу не правят. Массово не переносить.

Component-local, эталон multi-select. Один кусок — плоские файлы. Имя context — `context.ts`, не `context.tsx`.

```
.partials/
├── contexts/
│   ├── context.ts
│   └── context.interface.ts
└── providers/
    ├── provider.tsx
    └── provider.interface.ts
```

Несколько кусков — агрегатор в корне папки, ребёнок `{child}/` с тем же именем файла.

App-level — `src/providers/{feature}/.partials/`: `provider.tsx` рядом с `contexts/`. Отдельной папки `providers/` внутри `.partials` нет. Дети provider — `.partials/{child}/provider.tsx`, дети context — `contexts/{child}/context.ts`.

## Props

Публичные флаги: `is*` / `has*` / `can*` (`isDisabled`, `isOpen`, `isSelected`).

Не публиковать DOM-имена `disabled` / `open` / `checked`.

Uncontrolled: `defaultOpen`, `defaultSelected`. Callbacks: `on*Change`.

Варианты — enum, не boolean `isPrimary`.

Порядок публичных props в типе и в JSX: данные / слоты → `is*` / `has*` / `can*` → `default*` → `on*` → `className` последним. Не сыпать props в случайном порядке.

```tsx
type ButtonProps = {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  isDisabled?: boolean;
  onPress?: () => void;
  className?: string;
};
```

`className` передавать последним. Для классов использовать `classnames`, не `cn` и не `cva`.

## Anti-patterns

- Выдуманный import path и копия kit в `src/`
- `cn` / `cva` вместо `classnames`
- Плоские state-классы CSS вместо host и `data-*`
- Свой скелетон на виджет вместо `mosuk-ui/components/skeleton`
- Обход compound API плоскими `div`
- `Typography` внутри `Button` / `Chip` / `Toggle.Button` / `Segment.Button` / `Tabs.Header.Item` для подписи
- `shrink-0`, `size-*`, `w-*`, `h-*` на lucide внутри action-host (размер и цвет уже на host)
- `text-zinc-*` и прочий цвет текста на Button вместо `variant`

## Как собрать экран из фичи

1. Slug из `list_components` или, если его там нет, из `node_modules/mosuk-ui` проекта.
2. Импорт subpath.
3. **`get_component_guide`** kind/slug — prose: назначение, анатомия, шаги, anti-patterns (`list_components` → `hasAgentGuide`).
4. Props и Example: `get_component_docs`. Слоты compound не выдумывать.
5. Для action-host — `COMPOSITION.md`; остальное — из guide-карточки feature.
6. Токены и палитра: `get_docs` → `DESIGN.md`; CSS vars фичи — `dist/docs/{kind}/{Feature}.md` § Styling или `get_component_docs`.
