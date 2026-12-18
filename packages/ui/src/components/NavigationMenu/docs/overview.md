# NavigationMenu

Импорт: `@mosuk/ui/components/NavigationMenu`

```tsx
import { NavigationMenu } from '@mosuk/ui/components/NavigationMenu';
```

Legacy (deprecated): `@mosuk/ui/components/navigation-menu` — тот же API, предпочитайте PascalCase.

## Когда использовать

Хедер сайта с mega-menu viewport.

## Anatomy

```tsx
import { NavigationMenu } from '@mosuk/ui/components/NavigationMenu';

<NavigationMenu>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Open />
      <NavigationMenu.Content />
    </NavigationMenu.Item>
  </NavigationMenu.List>
  <NavigationMenu.Viewport />
</NavigationMenu>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на NavigationMenu.Overview.Popup

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | NavigationMenu.Overview.Popup | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-variant` | NavigationMenu.Overview.Popup | prop variant |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--navigation-menu-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--navigation-menu-bg` | module CSS | Фон выпадашки |
| `--navigation-menu-color` | module CSS | Текст |
| `--navigation-menu-border` | module CSS | Рамка |
| `--navigation-menu-radius` | module CSS | Радиус |
| `--navigation-menu-shadow` | module CSS | Тень |
| `--navigation-menu-variant` | utilities | Внутренняя метка |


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
<div style={{ ['--navigation-menu-bg']: '#fff' } as React.CSSProperties}>
  <NavigationMenu />
</div>
```

### Хорошо

```tsx
<Popup variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

- Docs: `/components/NavigationMenu` — preview и API.

Документация agents: палитра только через публичные props kit.
