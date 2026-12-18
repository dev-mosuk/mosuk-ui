# @mosuk/ui — карта для агентов

Пакет UI-kit для Next.js + Tailwind CSS 4. После `npm i @mosuk/ui` этот файл лежит в корне установленного пакета (рядом с `docs/`).

## Импорты

```ts
import { Button } from '@mosuk/ui/components/Button';
import { Input } from '@mosuk/ui/components/Input';
import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';
```

Только subpath: `@mosuk/ui/{components|blocks|providers|hooks|services|layout}/<Feature>`. Не импортируй корень `@mosuk/ui` как баррель контролов. Не копируй исходники в `src/` приложения.

Публичный путь — **PascalCase** (`HeroSheet`, `Button`). Legacy kebab (`@mosuk/ui/blocks/hero-sheet`, `@mosuk/ui/components/button`) ещё работает через shim, но **deprecated**. Shim снимаем в следующем major — не удаляй в этом цикле.

## Definition of Done (фича)

1. Папка `src/{kind}/{Feature}/` без `.partials`, PascalCase.
2. `docs/overview.md` — глубокая kit-md (см. ниже); эталон `src/components/Button/docs/overview.md`.
3. `demo/main.md` — один `tsx` fence, только `@mosuk/ui/...` (без `dist/`); сценарии — доп. `demo/*.md`.
4. Legacy kebab: hyphenated file shim `src/{kind}/{kebab}.ts` **или** dual entry в `dist/package.json` exports (для `button`/`Button` без src-shim — case-insensitive FS).
5. Docs-сайт: route `/{kind}/{Feature}`, `readKitDemoFence`, preview через пакет; redirect со старого kebab.

Трекер пробелов: `npm run docs:gaps` (`scripts/list-docs-gaps.ts`).  
Проверка глубины (пилот и `--all`): `npm run docs:validate`.

## Шаблон `docs/overview.md` (kit-md)

Порядок **H2** для каждой фичи (допускается вводный блок до первого H2):

| H2 | Содержание |
| --- | --- |
| `## Usage` | import `@mosuk/ui/{kind}/{Feature}` (PascalCase), минимальный рабочий пример |
| `## Anatomy` | compound-слоты из `index.ts`, дерево JSX |
| `## Examples` | несколько `###` сценариев, каждый — `tsx` fence |
| `## Styling` | props вместо самодельных классов; таблицы `data-*`; `--feature-*` CSS vars (kit vs consumer); `className` только layout |
| `## API` | таблица props **по каждой публичной части** compound |
| `## Accessibility` | семантика, `aria-*`, клавиатура, reduced motion |
| `## Anti-patterns` | Bad/Good fences |

Шаблон для новых фич: `scripts/templates/docs-overview.md`. Сборка в npm: `npm run build:docs` → `dist/docs/{kind}/{Feature}.md` (+ Demo из `demo/*.md`).

## Куда читать дальше

| Файл | Зачем |
| --- | --- |
| `docs/llms.txt` | Оглавление |
| `docs/llms-components.txt` | Список компонентов |
| `docs/components/<Feature>.md` | Полная дока фичи (+ Demo) |
| `README.md` | Установка и философия для людей |

## MCP

stdio (рекомендуется в чужом репо):

```json
{
  "mcpServers": {
    "@mosuk/ui": {
      "command": "npx",
      "args": ["-y", "@mosuk/ui-mcp@latest"]
    }
  }
}
```

HTTP (тот же сервер из пакета `@mosuk/ui-mcp`): `https://ui.mosuk.ru/api/mcp` (local: docs `/api/mcp`).

Tools: `list_components`, `get_component`, `get_component_guide`, `get_component_docs`, `get_component_source`, `get_component_styles`, `get_theme_variables`, `get_docs`, `get_kit_rules`, `get_overview`.

Контрактные файлы в корне пакета: `AGENTS.md`, `DESIGN.md`, `COMPOSITION.md`. Оглавление: `docs/llms.txt`.

## Recipes

Связки нескольких фич (не публичный JS-export): `docs/recipes/*.md`, страница `/recipes/app-shell`. Пилот: App shell = Resizable + Button + ScrollShadow.

## Demos

Примеры для агентов — `demo/*.md` (после сборки секция Demo в `docs/<Feature>.md`). В fence только публичные импорты `@mosuk/ui/...`.

## Anti-patterns

| Плохо | Хорошо |
| --- | --- |
| Props `color` / `tone` у Button (их нет) | `variant='primary'` и `size={8}` |
| Выдуманные `action-fill-*` вместо Button | `<Button variant='primary'>…</Button>` |
| `<Typography>` внутри Button / Chip | иконка + текстовый child |
| Глубокий import из `.partials` | публичный subpath `@mosuk/ui/components/<Feature>` |
| Demo import на `dist/` или `../../dist/...` | `@mosuk/ui/{components|blocks}/…` в `.md` fence |

## Не путать

- Этот `AGENTS.md` — для **потребителя** npm.
- `@mosuk/ui/.cursor/agents.md` — только для **разработки** кита в Cursor.
