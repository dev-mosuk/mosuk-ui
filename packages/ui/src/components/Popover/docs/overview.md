# Popover

Импорт: `@mosuk/ui/components/Popover`

```tsx
import { Popover } from '@mosuk/ui/components/Popover';
```

Legacy (deprecated): `@mosuk/ui/components/popover` — тот же API, предпочитайте PascalCase.

## Когда использовать

Панель по клику: меню, компактная форма.

## Anatomy

```tsx
import { Popover } from '@mosuk/ui/components/Popover';

<Popover>
  <Popover.Open />
  <Popover.Close />
  <Popover.Overview>
    <Popover.Overview.Popup />
  </Popover.Overview>
</Popover>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на Popover.Overview.Popup

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | Popover.Overview.Popup | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-variant` | Popover.Overview.Popup | prop variant |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--popover-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--popover-bg` | module CSS + data-variant | Фон |
| `--popover-color` | module CSS | Текст |
| `--popover-border` | module CSS | Рамка |
| `--popover-radius` | module CSS | Радиус |
| `--popover-shadow` | module CSS | Тень |
| `--popover-variant` | utilities | Внутренняя метка |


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
<div style={{ ['--popover-bg']: '#fff' } as React.CSSProperties}>
  <Popover />
</div>
```

### Хорошо

```tsx
<Popup variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

- Docs: `/components/Popover` — preview и API.

Документация agents: палитра только через публичные props kit.
