# Tooltip

Импорт: `@mosuk/ui/components/Tooltip`

```tsx
import { Tooltip } from '@mosuk/ui/components/Tooltip';
```

Legacy (deprecated): `@mosuk/ui/components/tooltip` — тот же API, предпочитайте PascalCase.

## Когда использовать

Краткая подсказка по hover/focus без модального слоя.

## Anatomy

```tsx
import { Tooltip } from '@mosuk/ui/components/Tooltip';

<Tooltip>
  <Tooltip.Open />
  <Tooltip.Content>
    <Tooltip.Content.Arrow />
  </Tooltip.Content>
</Tooltip>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на Tooltip.Content

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | Tooltip.Content | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-variant` | Tooltip.Content | prop variant |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--tooltip-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--tooltip-bg` | module CSS + data-variant | Фон popup |
| `--tooltip-color` | module CSS + data-variant | Текст |
| `--tooltip-border` | module CSS | Рамка |
| `--tooltip-radius` | module CSS | Скругление |
| `--tooltip-shadow` | module CSS | Тень |
| `--tooltip-variant` | utilities tooltip-variant-* | Внутренняя метка variant |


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
<div style={{ ['--tooltip-bg']: '#fff' } as React.CSSProperties}>
  <Tooltip />
</div>
```

### Хорошо

```tsx
<Content variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.

- Docs: `/components/Tooltip` — preview и API.
