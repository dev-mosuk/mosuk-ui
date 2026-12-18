# DESIGN.md - @mosuk/ui

Визуальный контракт библиотеки. Источник токенов — CSS пакета `@mosuk/ui` (`index.css`, `styles/`). Если этот текст расходится с установленным пакетом, побеждает пакет.

Порядок классов экрана и папки страницы здесь не задаются.

## Setup

Стили kit подключают один раз после Tailwind. Корневой каскад:

```css
@layer properties, theme, base, mosuk-ui, components, utilities;
```

Модули feature kit живут в `@layer mosuk-ui`.

Тема: `data-theme` или провайдер theme kit.

## Токены

`var`, не сырые px для ритма.

| Назначение | Примеры |
| --- | --- |
| Spacing | `var(--spacing)` (база 0.25rem), множители через calc |
| Type | `var(--text-*)`, `var(--leading-*)` |
| Radius | `var(--radius-*)` |
| Color | `var(--color-*)` и theme vars kit |

Запрещено: `font-size`, `line-height` и `border-radius` через `calc(var(--spacing) * N)`, если есть `--text-*`, `--leading-*` или `--radius-*`.

## Host фичи

```tsx
classNames(
  'mosuk-{feature}',
  '@container/{feature}',
  'group/{feature}',
  styles.{feature},
  rest?.className,
)
```

`group` и `@container` на визуальном корне. У portal-оверлея host — Portal.

## CSS module фичи

Одно дерево: один host, дети и состояния вложены.

```css
.button {
  display: inline-flex;

  &[data-disabled='true'] {
    opacity: 0.5;
  }

  .icon {
    flex: none;
  }
}
```

В TSX один `styles.button` и `data-disabled` на DOM. Плоские `styles.*With*` и `*Expanded` не заводить.

Порядок свойств: overflow, position, layout, size, spacing, type, background, border, shadow, filters, interaction, motion.

## z-index

| Диапазон | Роль |
| --- | --- |
| 0–99 | контент |
| 100–199 | popover, tooltip |
| 200+ | dialog, drawer, modal |

## Варианты light / dark

Primary остаётся заметнее secondary в обеих темах. Не зеркалить номера токенов так, чтобы primary стал слабее secondary в dark.

## Do

- Сначала semantic tokens и variants kit, потом свой примитив.
- Один host и `data-*` для состояний.
- Не ломать focus, disabled и invalid поведение kit.

## Full-designed hosts

У action-host (`button`, `chip`, обёртки Button в toggle/segment/tabs/empty) на корне уже заданы flex, gap, `font-size` от `size`, цвет от `variant`, размер svg через `& :where(svg)`.

Не дублировать это Tailwind на children. Карточки компонентов и Good/Bad: **COMPOSITION.md**.

## Don't

- Хардкод цвета и радиуса, если токен уже есть.
- Смешивать чужие шкалы spacing и radius.
- Обходить compound API плоскими `div`.
- Перестилизовывать подпись и иконку внутри full-designed host (см. COMPOSITION.md).
