# ContextMenu

Импорт: `@mosuk/ui/components/ContextMenu`

```tsx
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';
```

Legacy (deprecated): `@mosuk/ui/components/context-menu` — тот же API, предпочитайте PascalCase.

## Когда использовать

Меню по правому клику / long press.

## Anatomy

```tsx
import { ContextMenu } from '@mosuk/ui/components/ContextMenu';

<ContextMenu>
  <ContextMenu.Open />
  <ContextMenu.Overview>
    <ContextMenu.Overview.Popup />
  </ContextMenu.Overview>
  <ContextMenu.Separator />
</ContextMenu>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на ContextMenu.Overview.Popup

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | ContextMenu.Overview.Popup | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-variant` | ContextMenu.Overview.Popup | prop variant |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--context-menu-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--context-menu-bg` | module CSS | Фон меню |
| `--context-menu-color` | module CSS | Текст |
| `--context-menu-border` | module CSS | Рамка |
| `--context-menu-radius` | module CSS | Радиус |
| `--context-menu-shadow` | module CSS | Тень |
| `--context-menu-separator` | module CSS | Цвет Separator в меню |
| `--context-menu-variant` | utilities | Внутренняя метка |


### className

`w-full`, `gap-*`, `p-*`. Open/Close — `Button`, не `action-fill-*`.

## API

Таблицы на docs-сайте (секция API). Типы — `*.interface.ts` и namespace в `index.ts`.

## Accessibility

- Триггер открытия — кнопка или kit Open с доступным именем.
- Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.
- Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.
- Закрытие — kit Close или Escape (Base UI).

## Anti-patterns

### Плохо

```tsx
<div style={{ ['--context-menu-bg']: '#fff' } as React.CSSProperties}>
  <ContextMenu />
</div>
```

### Хорошо

```tsx
<Popup variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.

- Docs: `/components/ContextMenu` — preview и API.
