# scripts/

Сборка npm-пакета `@mosuk/ui` в `dist/`. Это не runtime API и не helpers компонентов.

| Файл | Роль |
| --- | --- |
| `build-dist.ts` | tsc-alias, CSS copy, metadata, exports |
| `copy-dist-assets.ts` | CSS + README/AGENTS/LICENSE → `dist/`; `syncUtilitiesBarrels` inlines feature `utilities.css` into `styles/utilities/{kind}/styles.css` (no deep `@import` into `components/*`) |
| `build-docs.ts` | `docs/` + `.partials/docs` (+ embed `demo/*.md`) → `dist/docs/**`, `llms-full.txt`, `guides/*` |
| `list-docs-gaps.ts` | Трекер фич без docs/demo/PascalCase (`npm run docs:gaps`) |
| `validate-docs-overview.ts` | Глубина `overview.md`: пилот Button; `--all` — Styling/A11y везде (`npm run docs:validate`) |
| `migrate-agent-ready.ts` | Soft-lift `.partials`, PascalCase + kebab shim, stub docs/demo |
| `templates/` | Шаблоны `docs-overview.md` / `demo-main.md` |
| `watch-dist-assets.ts` | watch CSS при `npm run dev` |

Запуск через npm scripts в корне пакета (`build`, `build:docs`, `dev`).
