# @mosuk/ui

- [ui.mosuk.ru](https://ui.mosuk.ru/) — документация и примеры
- [UI for Agents](https://ui.mosuk.ru/overview/mcp-server) — MCP, llms.txt, AGENTS
- MCP stdio: `npx -y @mosuk/ui-mcp@latest`
- MCP HTTP: `https://ui.mosuk.ru/api/mcp` (local docs: `/api/mcp`)
- [dev.mosuk.ru](https://dev.mosuk.ru/) — наш сайт, занимаемся разработкой web-приложений

## Философия

Пакет для Next.js и Tailwind CSS 4. Корневого JS-входа нет: `import` из `@mosuk/ui` не собирает контролы. Каждый путь свой — `@mosuk/ui/components/button`, `@mosuk/ui/hooks/…`, `@mosuk/ui/providers/…`, `@mosuk/ui/services/…`. В бандл попадает только то, что импортировали. Маска, телефон и поиск — отдельные входы, не флаги одного Input.

Внешность задаётся через `className`. Для Button — `button-size-*` и `button-variant-*` (например `button-size-8 md:button-size-9 button-variant-primary`); не путать с Tailwind `size-*` (width/height).

Слои объявлены в `@mosuk-ui/styles` (`packages/styles/index.css`): `properties`, `theme`, `base`, `mosuk-ui`, `components`, `utilities`. Слой `mosuk-ui` идёт сразу после `base`, поэтому дефолт компонента выше базовых стилей. `components` и `utilities` стоят позже: утилиты Tailwind перекрывают кит. Проп `as` меняет тег, классы остаются. `import '@mosuk/ui'` по-прежнему отдаёт этот CSS из `dist/`.

## Подключение

```bash
npm i @mosuk/ui
```

В `src/index.css` пакет уже импортирует Tailwind. Повторный `@import "tailwindcss"` в проекте не нужен:

```css
@import '@mosuk/ui';
```

В `layout.tsx` этот CSS — первый импорт: кто первый объявил слой `mosuk-ui`, тот фиксирует порядок слоёв.

Primary по желанию: `--color-primary-50` … `--color-primary-900` в `:root` сразу после импорта. Полная шкала — в [быстром старте](https://ui.mosuk.ru/overview/quick-start).

## Структура (пакет `packages/react` в monorepo)

| Путь                                     | Назначение                                                 |
| ---------------------------------------- | ---------------------------------------------------------- |
| `packages/styles/` | Глобальный CSS (`@mosuk-ui/styles`) |
| `packages/react/src/` | Компоненты, blocks, hooks, providers, services + CSS modules |
| `src/{components,blocks,hooks,providers,services,layout}/<Feature>/` | PascalCase feature (без `.partials`) |
| `…/docs/overview.md` + `…/demo/main.md` | Agent docs + demo fence (`@mosuk/ui/…` only) |
| `src/demo/*.md` | Составные demos |
| `scripts/` | Сборка npm-пакета → `dist/` (+ `docs:gaps`, migrate) |
| `dist/` | Публикация; dual exports PascalCase + legacy kebab |
| `docs/` (корень monorepo) | Next docs-сайт |
| `AGENTS.md` | Карта для AI-агентов (копируется в `dist/`) |

Legacy kebab import (`@mosuk/ui/components/button`) резолвится через `package.json` exports на ту же папку. Hyphenated file shims (`hero-sheet.ts`) — где нужно. Снятие shim — следующий major.

## Для агентов

После install читай в корне пакета:

1. `AGENTS.md` — карта + DoD
2. `DESIGN.md` / `COMPOSITION.md` — токены и children-контракт
3. `docs/llms.txt` — оглавление
4. `docs/components/<Feature>.md` — дока фичи (+ Demo)
5. `docs/recipes/` — связки фич (App shell)

Не путать с `.cursor/` — это только для разработки кита.

MCP tools: `list_components`, `get_component`, `get_component_guide`, `get_component_docs`, `get_component_source`, `get_component_styles`, `get_theme_variables`, …

## Разработка

```bash
npm run build      # tsc + scripts → dist/ (+ docs)
npm run build:docs # только dist/docs
npm run docs:gaps  # трекер фич без docs/demo/PascalCase
npm run dev        # watch
```

`scripts/` копирует в `dist/` обязательные `README.md`, `AGENTS.md`, `LICENSE` и генерирует `docs/`.
