# Drawer

Импорт: `@mosuk/ui/components/Drawer`

```tsx
import { Drawer } from '@mosuk/ui/components/Drawer';
```

Legacy (deprecated): `@mosuk/ui/components/drawer` — тот же API, предпочитайте PascalCase.

## Когда использовать

Sheet с края экрана, часто mobile.

## Anatomy

```tsx
import { Drawer } from '@mosuk/ui/components/Drawer';

<Drawer>
  <Drawer.Open />
  <Drawer.Viewport>
    <Drawer.Viewport.Backdrop />
    <Drawer.Viewport.Popup>
      <Drawer.Viewport.Popup.Header />
      <Drawer.Viewport.Popup.Body />
    </Drawer.Viewport.Popup>
  </Drawer.Viewport>
</Drawer>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на Drawer.Viewport.Popup

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | Drawer.Viewport.Popup | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-variant` | Drawer.Viewport.Popup | prop variant |
| `data-direction` | Drawer.Viewport.Popup | prop direction |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--drawer-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--drawer-bg` | module CSS + variant/direction | Фон sheet |
| `--drawer-color` | module CSS | Текст |
| `--drawer-border` | module CSS | Граница |
| `--drawer-shadow` | module CSS | Тень |
| `--drawer-variant` | utilities | Внутренняя метка |
| `--drawer-direction` | utilities drawer-direction-* | Сторона sheet |
| `--drawer-swipe-progress` | runtime Base UI | Swipe dismiss |
| `--drawer-swipe-movement-x/y` | runtime | Transform swipe |
| `--bleed` | module CSS root | Отступ от края viewport |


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
<div style={{ ['--drawer-bg']: '#fff' } as React.CSSProperties}>
  <Drawer />
</div>
```

### Хорошо

```tsx
<Popup variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.

- Docs: `/components/Drawer` — preview и API.
