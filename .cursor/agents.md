# @mosuk/ui monorepo

<!-- mcp-formed-at: 2026-12-17 -->

Роутер агента для monorepo: kit + docs. Skills в контекст сами не попадают - Read по `rules/rules.mdc`.

Отвечай на русском. Код, пути и идентификаторы не переводить.

## Зоны

| Путь | Куда смотреть |
| --- | --- |
| `docs/**` | docs-сайт: `skills/docs/SKILL.md`, `rules/docs.mdc` |
| `packages/ui/**` | kit: `skills/components`, `skills/blocks`, … + `rules/*.mdc` |
| `packages/ui/**` | глобальный CSS: `skills/styling` |
| Новый Next / `shared/api` | `skills/next-workflow` → MCP `next-js` `get_topic` |
| Kit props / guide | MCP `@mosuk/ui` (`get_component_guide`, `get_component_docs`) |

Не создаём `.claude` / `CLAUDE.md` — правила только в `.cursor/`.

## Приоритеты

1. Явный запрос в чате
2. Always-on: этот файл, `rules/rules.mdc`, `rules/subagents.mdc`
3. Glob-rule по открытым файлам (тонкий) → полный текст в skill
4. MCP при нехватке локального skill

Task: всегда `model: "composer-2.5"` (`skills/subagents/SKILL.md`).

Релиз kit (`X.Y.Z`, тег `v*`, удаление ветки после ship): `skills/release/SKILL.md`, `rules/release.mdc`.
