# Card

Импорт: `@mosuk/ui/components/Card`

```tsx
import { Card } from '@mosuk/ui/components/Card';
```

Legacy (deprecated): `@mosuk/ui/components/card` — тот же API, предпочитайте PascalCase.

## Когда использовать

Плитка с тенью, кликом, shimmer.

## Anatomy

```tsx
import { Card } from '@mosuk/ui/components/Card';

<Card variant="primary" press="scale">{children}</Card>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на Card

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | Card | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-variant` | Card | prop variant |
| `data-animation` | Card | prop animation |
| `data-press` | Card | prop press |
| `data-disabled` | Card | isDisabled |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--card-*` через `style` на родителе.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--card-bg` | module CSS + data-variant | Фон |
| `--card-color` | module CSS | Текст |
| `--card-border` | module CSS | Рамка |
| `--card-radius` | module CSS | Скругление |
| `--card-shadow` | module CSS | Тень |
| `--card-press` | module CSS / press mode | Подсветка press |
| `--card-muted` | module CSS | Shimmer и muted слой |
| `--card-variant` | utilities | Внутренняя метка |
| `--card-animation` | utilities | shimmer |
| `--card-press` | utilities card-press-* | Режим press |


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
<div style={{ ['--card-bg']: '#fff' } as React.CSSProperties}>
  <Card />
</div>
```

### Хорошо

```tsx
<Card variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.

- Docs: `/components/Card` — preview и API.
