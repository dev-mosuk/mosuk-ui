# Обзор MCP @mosuk/ui

Контракт пакета `@mosuk/ui`: импорты, props `is*`/`on*`, providers, composition поля, строки, тулбара и empty. Полные экраны приложения — MCP next-js.

stdio: `npx -y @mosuk/ui-mcp@latest`  
HTTP: `https://ui.mosuk.ru/mcp`

## Маршрут работы

1. `list_components` или `get_component` — import path.
2. `get_component_guide(kind, slug)` перед кодом.
3. `get_component_docs` — Props и Example.
4. `get_component_source` / `get_component_styles` — реальный TSX и CSS vars.
5. `get_theme_variables` — токены темы.
6. `get_kit_rules`, `get_docs` DESIGN.md / COMPOSITION.md при стилизации hosts.

## Установка `.cursor`

Из корня приложения:

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/ui-mcp/cursor/skills/mosuk-ui .cursor/skills/mosuk-ui
cp node_modules/@mosuk/ui-mcp/cursor/rules/mosuk-ui.mdc .cursor/rules/mosuk-ui.mdc
```

Пакет должен быть установлен (`npm i @mosuk/ui-mcp` или через `npx`). Повторный `cp` обновляет только skill и rule `mosuk-ui`.

После установки: skill `.cursor/skills/mosuk-ui/SKILL.md`, rule `.cursor/rules/mosuk-ui.mdc`. Guides и markdown фич — через MCP `get_component_guide` / `get_docs` или filesystem пакета (`docs/`, `guides/`).

## Без MCP в чате (fallback)

1. Read docs из установленного `@mosuk/ui-mcp` (`docs/llms-full.txt` или `guides/composition.md`).
2. Работа с фичей: `get_component_guide` / `docs/components/Button.md` → не scaffold без guide.
3. Не выдумывать subpath импорта; индекс — `list_components` или `docs/llms-components.txt`.

## Связанные серверы

| Путь | Назначение |
| --- | --- |
| `/start` | Агрегатор frontend/backend |
| `/next-js` | Страницы, shared, api-client |
