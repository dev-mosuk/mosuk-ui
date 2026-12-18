# @mosuk/ui-mcp

MCP-сервер для документации и исходников [@mosuk/ui](https://www.npmjs.com/package/@mosuk/ui).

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

HTTP: `https://ui.mosuk.ru/mcp`

## Установка `.cursor` (consumer)

Из корня чужого репозитория после `npm i @mosuk/ui-mcp` (или `npx -y @mosuk/ui-mcp@latest`):

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/ui-mcp/cursor/skills/mosuk-ui .cursor/skills/mosuk-ui
cp node_modules/@mosuk/ui-mcp/cursor/rules/mosuk-ui.mdc .cursor/rules/mosuk-ui.mdc
```

Повторный запуск перезаписывает только эти два пути. Остальной `.cursor` проекта не трогает.
