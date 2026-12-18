---
description: Репозиторий сайта документации пакета @mosuk/ui — структура кода, соглашения и шаблон страницы.
alwaysApply: true
---

## Назначение репозитория

Проект — **документация (веб‑сайт) для пакета [@mosuk/ui](https://www.npmjs.com/package/@mosuk/ui)**. Здесь живут маршруты, тексты, примеры кода и обёртки вокруг компонентов дизайн‑системы.

Зависимость kit: локально `"@mosuk/ui": "file:../packages/react/dist"` (сейчас **1.0.32**), в CI/проде - версия с npm.

Корень репозитория - monorepo `@mosuk/ui` на уровень выше этой папки (`docs/`). Сборка kit - `packages/react`, стили - `packages/styles`. Локальная разработка docs на dist: из `docs/` — `npm run dev:ui` (build dist, линковка в `node_modules`, watch кита + Next).

Onboarding-страницы живут под `src/app/overview/`; сайдбар делит их на Getting Started / Handbook / UI for Agents. MCP endpoint: `/api/mcp` (redirect со старого `/mcp`). LLMs feeds: `/overview/llms.txt`.

---

## App Router

Без route groups (`(docs)`, `(level)` и т.п.). Chrome docs — `AppLayout` в корневом `src/app/layout.tsx`.

```
src/app/
├── layout.tsx                 # providers + AppLayout
├── page.tsx                   # /
├── main/                      # home client
├── overview/…
├── blocks/{feature}/
├── components/{feature}/      # flat kit docs
├── hooks|providers|services|layout/…
└── …
```

URL зеркалят kit: `@mosuk/ui/components/button` ↔ `/components/button`.

---

## Шаблон страницы (эталон `components/button`)

Плоский каркас как у `mosuk.ru` `registration`: без `.partials`, PascalCase у корня маршрута, preview/code — private functions в том же design-файле.

```
components/button/
├── page.tsx
├── page.client.tsx
├── content/PageButtonContent.tsx
├── design/PageButtonArticle.tsx
├── design/PageButtonMain.tsx      # Section + Demo; Preview/Code — private fns
├── design/PageButtonApi.tsx
└── constants/PageButtonToc.constant.ts
    constants/PageButtonApi.constant.ts
    …
```

| Слой | Файл | Роль |
| --- | --- | --- |
| Server | `page.tsx` | `generateMetadata`, `PageButton` |
| Client | `page.client.tsx` | `section` + `PageButtonContent` |
| Оркестратор | `content/PageButtonContent.tsx` | shared `<Content toc={…}>` + секции |
| Секция | `design/PageButtonMain.tsx` | kit `Section` + `Demo` |
| Данные | `constants/PageButton*.constant.ts` | TOC, API, варианты |

Имена: `Page{Feature}{Section}` (`PageButtonMain`, `PageColorPickerApi`). Мелкие overview могут обойтись одним `design/` без `content/`.

### Обязательные примитивы docs

| Роль | Компонент | Импорт |
| --- | --- | --- |
| Корень страницы | **Content** | `@/shared/app/components/Content` |
| Шапка с prev/next | **PageArticle** | `@/shared/app/components/PageArticle` |
| Группа заголовка | **Article** | `@/shared/app/components/Article` |
| Preview + код | **Demo** | `@/shared/app/components/Demo` |
| Таблица props | **Api** | `@/shared/app/components/Api` |
| Блок кода | **Code** | `@/shared/app/components/Code` |
| Секция | kit **Section** | `@mosuk/ui/components/section` |
| Текст | kit **Typography** | `@mosuk/ui/components/typography` |

**Правило:** видимый текст — через kit **Typography**; live preview и код — через **Demo** (`Demo.Preview` + `Demo.Code`).

### Metadata

Как у соседних страниц: `NEXT_PUBLIC_SERVICE_NAME`, `NEXT_PUBLIC_SERVICE_URL` для Open Graph.

---

## Shared UI

Плоские PascalCase-файлы, без barrels и без `.partials`:

```
shared/app/components/
  Content.tsx (+ Content.module.css)
  Article.tsx, PageArticle.tsx
  Demo.tsx, Code.tsx, Api.tsx
  icons/Github.tsx, Mosuk.tsx, Npm.tsx
shared/app/layout/
  AppLayout.tsx, HeaderDesktop.tsx, SidebarDesktop.tsx, SidebarToc.tsx
```

Публичный named export из файла: `import { Content } from '@/shared/app/components/Content'`.

Меню сайдбара: `shared/app/constants/menu/constants.ts` (`MenuConstants`) — от него же строится `sitemap.ts`.

---

## classNames

Группируйте классы в таком порядке:

| Порядок | Группа | Примеры |
| --- | --- | --- |
| **0** | Контейнер и group | `@container`, `group` |
| **1** | Overflow | `overflow-hidden` |
| **2** | Позиционирование | `relative`, `absolute` |
| **3** | Отображение | `flex`, `grid`, `hidden` |
| **4** | Размеры | `w-full`, `h-12`, `min-w-0` |
| **5** | Фон | `bg-gray-100` |
| **6** | Текст | `text-sm`, `text-gray-500` |
| **7** | Отступы | `p-4`, `gap-4` |
| **8** | Граница / радиус | `border`, `rounded-lg` |
| **9** | Тень | `shadow-sm` |
| **10** | Курсор | `cursor-pointer` |
| **11** | Условные | `{ 'bg-primary-100': isActive }` |
| **12** | Hover | `hover:bg-gray-200` |

`rest?.className` / `className` проп — последним.

---

## Импорты

- Только алиас **`@/`**.
- Kit в примерах: `@mosuk/ui/{components\|blocks\|providers\|hooks\|services}/{feature}`.
- Docs primitives: `@/shared/app/components/Content` (и соседи).

---

## Env

База — `.env.production`. Локальные перекрытия — `.env.development`.

| Variable | Назначение |
| --- | --- |
| `NEXT_PUBLIC_SERVICE_NAME` | Имя сервиса (SEO) |
| `NEXT_PUBLIC_SERVICE_URL` | Абсолютный URL |

Загрузка: `loadAppEnv` в `next.config.ts` + `dotenv-cli` в скриптах.

---

## Эталоны

| Страница | Путь |
| --- | --- |
| Component docs | `src/app/components/Button/` |
| Blocks docs | `src/app/blocks/HeroSheet/` |
| Overview | `src/app/overview/quick-start/` |
| Home | `src/app/page.tsx` + `src/app/main/` |
| Shared chrome | `src/shared/app/layout/AppLayout.tsx` |
