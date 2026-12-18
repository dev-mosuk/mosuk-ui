# kit-md: шаблон `docs/overview.md`

Канонический пример: `src/components/Button/docs/overview.md`.

## Обязательные секции (порядок H2)

1. **Usage** — `import { Feature } from '@mosuk/ui/{kind}/{Feature}'`, один end-to-end fence.
2. **Anatomy** — публичное дерево compound из `index.ts`.
3. **Examples** — `###` подсценарии (variant, disabled, controlled…).
4. **Styling** — props / `data-*` / CSS variables / `className`; явно «kit задаёт» vs «потребитель не переопределяет на родителе».
5. **API** — markdown-таблицы props по частям (`Root`, `Trigger`, …).
6. **Accessibility** — имена, disabled, фокус, motion.
7. **Anti-patterns** — Bad/Good.

## Demos

- `demo/main.md` — главный preview для docs-сайта.
- `demo/{scenario}.md` — доп. сценарии; попадают в `dist/docs` как `## Demo: {scenario}`.

## Валидация

```bash
npm run docs:validate          # пилот Button
npm run docs:validate -- --all # Styling + Accessibility у всех overview
```