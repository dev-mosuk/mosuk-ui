# Обзор MCP @mosuk/ui

Контракт пакета `@mosuk/ui`: импорты, props `is*`/`on*`, providers, composition. Структура Next-приложения — MCP next-js.

stdio: `npx -y @mosuk/ui-mcp@latest`  
HTTP: `https://ui.mosuk.ru/api/mcp`

## Маршрут работы

1. `list_components` или `get_component` — import path.
2. `get_component_guide(kind, slug)` перед кодом.
3. `get_component_docs` — Props и Example.
4. `get_component_source` / `get_component_styles` — реальный TSX и CSS vars.
5. `get_theme_variables` — токены темы.
6. `get_kit_rules`, `get_docs` DESIGN.md / COMPOSITION.md при стилизации hosts.

## Установка `.cursor`

1. Проверить `.cursor/skills/@mosuk/ui/`: `SKILL.md`, `CATALOG.md`, опционально `guides/`, `rules/@mosuk/ui/`.
2. **Контракт kit** → `get_overview` (инструкции + ссылки на `get_docs`).
3. **Guides по фичам** → `get_component_guide` (без отдельного sync-tool на этом сервере).
4. После `npx -y @mosuk/ui-mcp@latest` — доки идут в пакете MCP (`docs/llms.txt`, `docs/llms-full.txt`, `guides/*`).

Полные markdown фич и handbook-стабы: `get_docs` или filesystem пакета `@mosuk/ui-mcp`.

## Без MCP в чате (fallback)

1. Read docs из установленного `@mosuk/ui-mcp` (`docs/llms-full.txt` или `guides/composition.md`).
2. Работа с фичей: `get_component_guide` / `docs/components/Button.md` → не scaffold без guide.
3. Не выдумывать subpath импорта; индекс — `skills/@mosuk/ui/CATALOG.md` или `llms-components.txt`.

## Связанные серверы

| Путь | Назначение |
| --- | --- |
| `/start` | Агрегатор frontend/backend |
| `/next-js` | Страницы, shared, api-client |
