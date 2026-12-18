# mosuk-ui — карта для агентов

Пакет UI-kit для Next.js + Tailwind CSS 4. После `npm i mosuk-ui` этот файл лежит в корне установленного пакета (рядом с `docs/`).

## Импорты

```ts
import { Button } from 'mosuk-ui/components/Button';
import { Input } from 'mosuk-ui/components/Input';
import { HeroSheet } from 'mosuk-ui/blocks/HeroSheet';
```

Только subpath: `mosuk-ui/{components|blocks|providers|hooks|services|layout}/<Feature>`. Не импортируй корень `mosuk-ui` как баррель контролов. Не копируй исходники в `src/` приложения.

Публичный путь — **PascalCase** (`HeroSheet`, `Button`). Legacy kebab (`mosuk-ui/blocks/hero-sheet`, `mosuk-ui/components/button`) ещё работает через shim, но **deprecated**. Shim снимаем в следующем major — не удаляй в этом цикле.

## Definition of Done (фича)

1. Папка `src/{kind}/{Feature}/` без `.partials`, PascalCase.
2. `docs/overview.md` — import, usage, props (и compound при слотах).
3. `demo/main.md` — один `tsx` fence, только `mosuk-ui/...` (без `dist/`).
4. Legacy kebab: hyphenated file shim `src/{kind}/{kebab}.ts` **или** dual entry в `dist/package.json` exports (для `button`/`Button` без src-shim — case-insensitive FS).
5. Docs-сайт: route `/{kind}/{Feature}`, `readKitDemoFence`, preview через пакет; redirect со старого kebab.

Трекер пробелов: `npm run docs:gaps` (`scripts/list-docs-gaps.ts`).

## Куда читать дальше

| Файл | Зачем |
| --- | --- |
| `docs/llms.txt` | Оглавление |
| `docs/llms-components.txt` | Список компонентов |
| `docs/components/<Feature>.md` | Полная дока фичи (+ Demo) |
| `README.md` | Установка и философия для людей |

## MCP

- Prod: `https://ui.mosuk.ru/api/mcp`
- Local docs: `http://localhost:4091/api/mcp`

Tools: `list_components`, `get_component`, `get_component_guide`, `get_component_docs`, `get_docs`, `get_kit_rules`, `get_overview`.

## Demos

Примеры для агентов — `demo/*.md` (после сборки секция Demo в `docs/<Feature>.md`). В fence только публичные импорты `mosuk-ui/...`. Составные примеры — `src/demo/*.md`.

## Anti-patterns

| Плохо | Хорошо |
| --- | --- |
| Props `color` / `tone` у Button (их нет) | `variant='primary'` и `size={8}` |
| Выдуманные `action-fill-*` вместо Button | `<Button variant='primary'>…</Button>` |
| `<Typography>` внутри Button / Chip | иконка + текстовый child |
| Глубокий import из `.partials` | публичный subpath `mosuk-ui/components/<Feature>` |
| Demo import на `dist/` или `../../dist/...` | `mosuk-ui/{components|blocks}/…` в `.md` fence |

## Не путать

- Этот `AGENTS.md` — для **потребителя** npm.
- `mosuk-ui/.cursor/agents.md` — только для **разработки** кита в Cursor.
