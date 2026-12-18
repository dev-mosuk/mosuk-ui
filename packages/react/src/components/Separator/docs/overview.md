# Separator

Импорт: `@mosuk/ui/components/Separator`

```tsx
import { Separator } from '@mosuk/ui/components/Separator';
```

## Когда использовать

Разделитель контента.

## Anatomy

```tsx
import { Separator } from '@mosuk/ui/components/Separator';

<Separator orientation="horizontal" variant="primary" />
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
| `variant` | Separator | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-orientation` | Separator | prop orientation |
| `data-variant` | Separator | prop variant |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--separator-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--separator-color` | module CSS + data-variant | Цвет линии |
| `--separator-orientation` | utilities | horizontal/vertical |
| `--separator-variant` | utilities | primary/secondary |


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
<div style={{ ['--separator-bg']: '#fff' } as React.CSSProperties}>
  <Separator />
</div>
```

### Хорошо

```tsx
<Separator variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

- Docs: `/components/Separator` — preview и API.

Документация agents: палитра только через публичные props kit.
