# Action

`Action` — кликабельная поверхность без вида кнопки: карточка, плитка, строка списка. Даёт press/highlight/ripple и shimmer, не подменяя типографику и layout children.

Импорт: `import { Action } from '@mosuk/ui/components/Action';`  
Legacy (deprecated): `@mosuk/ui/components/action`.

## Когда использовать

- Весь блок должен реагировать на нажатие, но визуально это не `Button`.
- Нужен общий press-отклик (`press`) или декоративный `animation='shimmer'` на оболочке.
- Внутри — произвольная вёрстка (`Card`, текст, медиа); оформление фона задаётся utility-классами kit (`action-fill-*`), не props `variant`.

Для явных CTA с заливкой и `size` — `Button`.

## Anatomy

```tsx
<Action>{children}</Action>
```

## Usage

```tsx
import { Action } from '@mosuk/ui/components/Action';

export function ClickableTile({ onOpen }: { onOpen: () => void }) {
  return (
    <Action
      press="scale"
      className="button-8 px-3 action-fill-gray-100 cursor-pointer"
      onClick={onOpen}
    >
      Открыть карточку
    </Action>
  );
}
```

## Examples

### Press highlight на плитке

```tsx
import { Action } from '@mosuk/ui/components/Action';

export function HighlightTile() {
  return (
    <Action press="highlight" className="rounded-xl p-4 action-fill-zinc-50">
      Нажми для highlight
    </Action>
  );
}
```

### Ripple и shimmer

```tsx
import { Action } from '@mosuk/ui/components/Action';

export function ShimmerCard() {
  return (
    <Action
      press="ripple"
      animation="shimmer"
      className="rounded-2xl p-6 action-fill-white"
    >
      Контент карточки
    </Action>
  );
}
```

### Как `button` с блокировкой

```tsx
import { Action } from '@mosuk/ui/components/Action';

export function DisabledAction() {
  return (
    <Action as="button" type="button" isDisabled press="scale" className="px-4 py-2">
      Недоступно
    </Action>
  );
}
```

## Styling

### Props вместо самодельных классов

`press` и `animation` — единственные визуальные режимы host. Фон и радиус — через layout/fill utilities на `className`, не выдуманные props.

### data-*

| Атрибут | Источник |
| --- | --- |
| `data-press` | prop `press` |
| `data-animation` | prop `animation` |
| `data-disabled` | `isDisabled` |

### CSS variables

| Переменная | Где объявлена | Кто задаёт |
| --- | --- | --- |
| `--action-press` | `styles.module.css` `:root` | kit (цвет блика highlight/ripple) |
| `--action-press-scale-inset` | `styles/utilities.css` `:root` | kit (3px), не потребитель |
| `--action-animation` | `utilities.css` `@utility action-animation-*` | utility class |
| `--action-press-mode` | `utilities.css` `@utility action-press-*` | utility class |
| `--press-inline-size` | используется в scale | kit в `onPointerDown` на host |
| `--press-x`, `--press-y` | ripple | kit в `onPointerDown` на host |

### className

Layout, padding, `action-fill-*`, `rounded-*`, `cursor-pointer`. Не задавайте `--action-press` на родителе ради «кастомного» ripple.

## API

### Action

| Prop | Тип |
| --- | --- |
| `as` | `C` (default `'div'`) |
| `ref` | `Ref<any>` |
| `animation` | `'none' \| 'shimmer'` (default `'none'`) |
| `press` | `'none' \| 'scale' \| 'highlight' \| 'ripple' \| false` (default `'none'`) |
| `isDisabled` | `boolean` (default `false`) |
| `style` | `CSSProperties` |
| `className` | `string` |
| `onPointerDown` | `PointerEventHandler<any>` |
| `children` | `ReactNode` |

Плюс атрибуты элемента `as`, кроме коллизий.

## Accessibility

- `as='button'`: нативный `disabled` при `isDisabled`.
- Иначе: `aria-disabled={true}` при `isDisabled`, `pointer-events: none` в CSS.
- Семантика клика (`onClick`, роль, фокус) — ответственность приложения и выбранного `as`.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--action-press' as string]: '#f00' }}>
  <Action press="ripple">Контент</Action>
</div>
```

### Good

```tsx
<Action press="ripple" className="action-fill-zinc-100 rounded-lg p-3">
  Контент
</Action>
```

### Bad

```tsx
<Action disabled onClick={fn}>
  Клик
</Action>
```

### Good

```tsx
<Action isDisabled onClick={fn}>
  Клик
</Action>
```