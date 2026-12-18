---
name: overview
description: >-
  MCP next-js, sync_cursor, /start, штамп mcp-formed-at.
---

# Обзор MCP next-js

Структура Next App Router: `app/`, `shared/api/`, design, hooks. Kit props - MCP `/@mosuk/ui`.

MCP: `https://mcp.mosuk.ru/next-js`

## Маршрут

1. Нетривиальная задача / новый файл → `get_topic(workflow)`.
2. `list_topics` → `get_topic` по пути файла.
3. Расширять соседа в том же домене; greenfield domain - эталон orders/banners в топиках.

## `.cursor` в другом проекте

1. `package.json` + `next.config.*`.
2. Полный frontend → `/start` profile `frontend` (next-js + @mosuk/ui).
3. Только next → `sync_cursor` на next-js.
4. Штамп `<!-- mcp-formed-at: … -->` в `agents.md`.

В **этом** workspace полный next-бандл не разворачивать: локально overview + workflow; остальное через MCP.
