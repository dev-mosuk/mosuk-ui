---
name: release
description: >-
  Релиз @mosuk/ui и @mosuk/ui-mcp: ветка X.Y.Z, alpha, merge в main, тег v*,
  удаление релизной ветки. Use when bumping versions, tagging, publishing npm,
  or cleaning release branches after ship.
---

# release

Rule: `.cursor/rules/release.mdc`

## Поток

1. Ветка `X.Y.Z` от `main` (не оставлять долгоживущие `dev`/`1.0.x` после merge).
2. Промежуточные коммиты: `X.Y.Z alpha-N` (версии пакетов можно не трогать до финала).
3. Финал: bump `@mosuk/ui` и `@mosuk/ui-mcp` (+ lock) до `X.Y.Z`, коммит `X.Y.Z`.
4. Push ветки → merge fast-forward в `main` → push `main` (Deploy docs).
5. Annotated tag `vX.Y.Z` → push tag (Publish npm через Trusted Publisher).
6. **Сразу удалить** релизную ветку local + remote.

## После релиза — удаление ветки

Обязательно, когда тег `vX.Y.Z` уже на origin и `main` содержит коммит релиза:

```bash
git checkout main
git pull
git push origin --delete X.Y.Z
git branch -D X.Y.Z
git fetch --prune
```

Не удалять: `main`, теги `v*`. Не force-push в `main`.

## Не делать

- Оставлять `origin/1.0.N` после merge «на всякий случай»
- Публиковать npm без тега `v*` (локальный publish — только fallback)
- Создавать PR ради fast-forward merge, если можно merge локально в `main`
