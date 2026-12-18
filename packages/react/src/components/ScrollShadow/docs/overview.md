# ScrollShadow

Импорт: `@mosuk/ui/components/ScrollShadow`

```tsx
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';
```

## Когда использовать

Скролл с fade по краям.

## Anatomy

```tsx
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';

<ScrollShadow orientation="vertical" size={40}>{children}</ScrollShadow>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Базовый host

См. demo/main.md.

### Публичные props

Внешний вид через variant/orientation/size.

### as

Полиморфный тег где есть.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | ScrollShadow | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-orientation` | ScrollShadow | prop orientation |
| `data-variant` | ScrollShadow | prop variant |
| `data-scroll-shadow-mode` | ScrollShadow | visibility режим |
| `data-scrollbar` | ScrollShadow | prop scrollbar |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--scroll-shadow-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--scroll-shadow-color` | module CSS + data-variant | Цвет маски |
| `--scroll-shadow-size` | prop size / utility | Размер fade |
| `--scroll-shadow-size-prop` | module default | Fallback 40px |
| `--scroll-shadow-orientation` | utilities | vertical/horizontal |
| `--scroll-shadow-variant` | utilities | primary…tertiary |
| `--scroll-shadow-start-fade` | runtime scroll | Начало градиента |
| `--scroll-shadow-end-fade` | runtime scroll | Конец градиента |
| `--scroll-shadow-offset` | prop offset | Inset маски |
| `--scroll-shadow-scrollbar` | prop scrollbar | Учёт scrollbar |


### className

`w-full`, `gap-*`, `p-*`. Open/Close — `Button`, не `action-fill-*`.

## API

Таблицы на docs-сайте (секция API). Типы — namespace в `index.ts`.

## Recipes

- [App shell](https://ui.mosuk.ru/recipes/app-shell) — ScrollShadow в Resizable panes. Исходник: `docs/recipes/app-shell.md` (`get_docs`).

## Accessibility

- Триггер открытия — кнопка или kit Open с доступным именем.
- Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.
- Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.
- Закрытие — kit Close или Escape (Base UI).

## Anti-patterns

### Плохо

```tsx
<div style={{ ['--scroll-shadow-bg']: '#fff' } as React.CSSProperties}>
  <ScrollShadow />
</div>
```

### Хорошо

```tsx
<ScrollShadow variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

- Docs: `/components/ScrollShadow` — preview и API.

Документация agents: палитра только через публичные props kit.
