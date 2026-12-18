# Breadcrumbs

Импорт: `@mosuk/ui/components/Breadcrumbs`

```tsx
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';
```

Legacy (deprecated): `@mosuk/ui/components/breadcrumbs` — тот же API, предпочитайте PascalCase.

## Когда использовать

Цепочка навигации; size/variant как у Button.

## Anatomy

```tsx
import { Breadcrumbs } from '@mosuk/ui/components/Breadcrumbs';

<Breadcrumbs>
  <Breadcrumbs.Button />
  <Breadcrumbs.Icon />
</Breadcrumbs>
```

## Usage

Собирайте только части из `index.ts`. Для overlay — не пропускайте Viewport/Overview/Popup.

## Examples

### Open + popup

См. demo/main.md.

### variant на Breadcrumbs

`variant="secondary"` вместо CSS variables.

### className layout

Отступы в Header/Body, не палитра.

### Controlled

Open state через корень Base UI, не условный рендер без Viewport.


## Styling

### Props

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | Breadcrumbs | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-size` | Breadcrumbs | prop size (Button scale) |
| `data-variant` | Breadcrumbs | prop variant |


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--breadcrumbs-*` через `style` на родителе.

Нет kit-owned CSS variables для override потребителем; используйте публичные props.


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
<div style={{ ['--breadcrumbs-bg']: '#fff' } as React.CSSProperties}>
  <Breadcrumbs />
</div>
```

### Хорошо

```tsx
<Breadcrumbs variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.

- Docs: `/components/Breadcrumbs` — preview и API.
