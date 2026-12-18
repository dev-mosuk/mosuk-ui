# Обзор MCP mosuk-ui

Контракт пакета `mosuk-ui`: импорты, props `is*`/`on*`, providers, composition. Структура Next-приложения — MCP next-js.

MCP: `https://ui.mosuk.ru/api/mcp`

## Маршрут работы

1. `list_components` или `get_component` — import path.
2. `get_component_guide(kind, slug)` перед кодом (или локальный `skills/mosuk-ui/guides/...` после полного sync).
3. `get_component_docs` — Props и Example.
4. `get_kit_rules`, `get_docs` composition/design при стилизации hosts.

## Установка `.cursor`

1. Проверить `.cursor/skills/mosuk-ui/`: `SKILL.md`, `CATALOG.md`, опционально `guides/`, `rules/mosuk-ui/`.
2. **Только kit (полный офлайн)** → `sync_cursor` на этом сервере — включает local guides.
3. **Frontend целиком / monorepo** → `/start` с `profile: frontend`: slim CATALOG + контракт; guides через MCP `get_component_guide`.
4. Нет штампа в `agents.md` или устаревший бандл → `update` и перезапись `write`.

Исходники, live markdown с ui.mosuk.ru, theme — по-прежнему MCP.

## Без MCP в чате (fallback)

1. Один раз выполнить `sync_cursor` (с guides) и записать все файлы из `write`.
2. Работа с фичей: Read guide (локальный или MCP) → не scaffold без guide.
3. Не выдумывать subpath импорта; индекс — `skills/mosuk-ui/CATALOG.md`.

## Связанные серверы

| Путь | Назначение |
| --- | --- |
| `/start` | Агрегатор frontend/backend |
| `/next-js` | Страницы, shared, api-client |
