# Dialog

Импорт: `@mosuk/ui/components/Dialog`

```tsx
import { Dialog } from '@mosuk/ui/components/Dialog';
```

Legacy (deprecated): `@mosuk/ui/components/dialog` — тот же API, предпочитайте PascalCase.

## Когда использовать

Блокирующее модальное окно по центру.

## Anatomy

```tsx
import { Dialog } from '@mosuk/ui/components/Dialog';

<Dialog>
  <Dialog.Open />
  <Dialog.Viewport>
    <Dialog.Viewport.Backdrop />
    <Dialog.Viewport.Popup>
      <Dialog.Viewport.Popup.Header />
      <Dialog.Viewport.Popup.Body />
      <Dialog.Viewport.Popup.Footer />
    </Dialog.Viewport.Popup>
  </Dialog.Viewport>
</Dialog>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на Dialog.Viewport.Popup

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | Dialog.Viewport.Popup | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-variant` | Dialog.Viewport.Popup | prop variant |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--dialog-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--dialog-bg` | module CSS + data-variant | Фон модалки |
| `--dialog-color` | module CSS | Текст |
| `--dialog-border` | module CSS | Рамка |
| `--dialog-shadow` | module CSS | Тень |
| `--dialog-variant` | utilities | Внутренняя метка |
| `--bleed` | module CSS | Вертикальный отступ popup |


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
<div style={{ ['--dialog-bg']: '#fff' } as React.CSSProperties}>
  <Dialog />
</div>
```

### Хорошо

```tsx
<Popup variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

- Docs: `/components/Dialog` — preview и API.

Документация agents: палитра только через публичные props kit.
