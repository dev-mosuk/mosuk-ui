# Observer

Импорт: `@mosuk/ui/components/Observer`

```tsx
import { Observer } from '@mosuk/ui/components/Observer';
```

## Когда использовать

Sticky/aside колонка (TOC).

## Anatomy

```tsx
import { Observer } from '@mosuk/ui/components/Observer';

<Observer as="aside">…</Observer>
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
| `variant` | Observer | Палитра через data-variant (если есть). |
| `className` | host / части | Layout потребителя. |

### data-*

_Host не экспонирует kit data-* кроме Base UI._


### CSS-переменные (kit-owned)

Потребитель **не** задаёт `--observer-*` через `style` на родителе.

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
<div style={{ ['--observer-bg']: '#fff' } as React.CSSProperties}>
  <Observer />
</div>
```

### Хорошо

```tsx
<Observer variant="secondary" />
```

### Плохо: выдуманные compound-слоты, свой portal, `disabled` вместо `isDisabled`.

### Хорошо: дерево из Anatomy, публичные `is*` props.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.

- Docs: `/components/Observer` — preview и API.
