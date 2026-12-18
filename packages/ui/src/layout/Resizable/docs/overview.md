# Resizable

Импорт: `@mosuk/ui/layout/Resizable`

```tsx
import { Resizable } from '@mosuk/ui/layout/Resizable';
```

## Когда использовать

Split panes с drag handle.

## Anatomy

```tsx
import { Resizable } from '@mosuk/ui/layout/Resizable';

<Resizable>
  <Resizable.Panel />
  <Resizable.Handle />
  <Resizable.Panel />
</Resizable>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на Resizable.Handle

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | Resizable.Handle | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

_Host не экспонирует kit data-* кроме Base UI._


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--resizable-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--resizable-handle-color` | module CSS theme | Цвет handle |
| `--resizable-handle-color-active` | module CSS | Handle при drag |


### className

`w-full`, `gap-*`, `p-*`. Open/Close — `Button`, не `action-fill-*`.

## API

Таблицы на docs-сайте (секция API). Типы — namespace в `index.ts`.

## Recipes

- [App shell](https://ui.mosuk.ru/recipes/app-shell) — Resizable + Button + ScrollShadow. Исходник для агентов: `docs/recipes/app-shell.md` (`get_docs`).

## Accessibility

- Handle resizable — pointer target достаточного размера; не скрывайте focus ring без замены.
- Панели сохраняют читаемый порядок DOM для скринридера.

## Anti-patterns

### Плохо

```tsx
<div style={{ ['--resizable-bg']: '#fff' } as React.CSSProperties}>
  <Resizable />
</div>
```

### Хорошо

```tsx
<Handle variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

- Docs: `/layout/Resizable` — preview и API.

Документация agents: палитра только через публичные props kit.
