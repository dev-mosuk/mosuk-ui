# COMPOSITION.md - @mosuk/ui

Встроенные стили host-компонентов и что класть в `children`. Не перестилизовывать Tailwind то, что уже задаёт CSS module kit.

Сложные compound (table, drawer, chat) — слоты только из `get_component_docs`, без выдуманных обёрток.

## Tiers

| Tier | Slug | Смысл |
| --- | --- | --- |
| 1 | `button`, `chip` | полный host: `size`, `variant`, flex, `font-size`, `& :where(svg)` |
| 2 | `toggle`, `segment`, `tabs`, `empty` | публичный узел рендерит `Button` внутри — те же children, что у Button |
| 3 | `typography`, `link`, `input`, `textarea`, `input-group` | другой контракт — не путать с кнопкой |
| 4 | `checkbox`, `switch`, `avatar` | control / media, не «иконка + подпись» |

Проверка CSS: `get_component_docs` и `dist/docs/components/Button.md` § Styling. Эталон Example: `get_component_docs` kind `components` slug `button`.

## Button

Import: `@mosuk/ui/components/Button`.

### Встроено на host

- `display: flex`, `align-items: center`, `gap` от `--button-size`
- `font-size`, `padding-inline`, высота от prop **`size`** (шаги spacing, default 8)
- `text-wrap: nowrap`, `text-overflow: ellipsis`
- **`& :where(svg)`** — размер svg от того же `--button-size`, **`color: inherit`**
- **`variant`** — палитра через CSS vars (`primary`, `secondary`, `tertiary`, `outline`, `ghost`)
- **`format`** — `button` | `icon` (квадрат без padding-inline)
- **`press`**, **`animation`**, **`isDisabled`**, **`isLoading`**

Props **вместо** utility на children: `variant`, `size`, `format`, `isDisabled`. `className` на Button — layout контекста (`w-full`, margin), не `text-sm` / `text-zinc-*` ради подписи.

### Children

- Lucide (или иконка) и **строка** или текстовый узел
- `strokeWidth={2}` на иконке — как в Example docs
- **Не** `Typography` внутри Button для подписи
- **Не** на svg: `shrink-0`, `size-*`, `w-*`, `h-*`

### Bad

```tsx
<Button
  variant="ghost"
  size={8}
  className={classNames(overviewOptionButtonClassName, 'text-zinc-400 dark:text-zinc-500')}
  onClick={onAddClick}
>
  <Plus strokeWidth={2} className={classNames('shrink-0')} />
  <Typography type="p4" className={classNames('min-w-0 truncate', 'text-inherit')}>
    Добавить «{trimmed}»
  </Typography>
</Button>
```

### Good

```tsx
<Button variant="ghost" size={8} onClick={onAddClick}>
  <Plus strokeWidth={2} />
  Добавить «{trimmed}»
</Button>
```

Muted action — `variant` (`ghost`, `tertiary`, `outline`), не `text-zinc-*` на host. Длинная подпись: host уже ellipsis; отдельный wrapper с `min-w-0 truncate` только при реальной вложенной разметке, без Typography.

## Chip

Import: `@mosuk/ui/components/chip`.

Тот же паттерн children, что **Button**: flex, `font-size` и `& :where(svg)` от **`--chip-size`** (default 6), `format` icon, variants fill/soft/…. Не оборачивать текст в `Typography`, не размерить svg вручную.

## Button family

Внутри рендер **`Button`**. Children-правила **идентичны § Button** — не дублировать стили на compound-кнопках.

| Import | Узел | Заметка |
| --- | --- | --- |
| `@mosuk/ui/components/toggle` | `Toggle.Button` | default `variant` ghost, `press` none; `size` из контекста `Toggle` |
| `@mosuk/ui/components/segment` | `Segment.Button` | горизонтально `size` может быть `segmentSize - 1` |
| `@mosuk/ui/components/tabs` | `Tabs.Header.Item` | ghost Button в header табов |
| `@mosuk/ui/components/empty` | `Empty.Button` | обёртка `<Button size={8} variant primary>` + класс empty |

## Typography

Import: `@mosuk/ui/components/typography`.

Leaf для **текста страницы**: `type`, `variant`, `isMuted`, `isTruncate`. **Не** вкладывать Typography в Button / Chip / Toggle.Button / Segment.Button / Tabs.Header.Item для подписи. **Не** оборачивать кнопку в Typography ради отступов — layout снаружи actions.

## Link

Import: `@mosuk/ui/components/link`.

`inline-flex` + gap; цвет через `variant`. Иконка — **`Link.Icon`**, не сырой svg с `size-*` / `shrink-0` (в CSS `.icon` = `1em`, `currentColor`).

## Input

Import: `@mosuk/ui/components/input`, `textarea`, `input-group`.

Host стилизует поле: `--input-size`, `font-size: var(--text-sm)`, placeholder. Значение — нативный input/textarea, **без** Typography внутри. Иконки в `input-group` — по compound/CSS feature, не button-паттерн.

## Controls

- **checkbox** — mark внутри control; не модель свободных icon+text children
- **switch** — thumb/track; не Button+label
- **avatar** — инициалы: `font-size` от `--avatar-size`; image slot, не Typography

## Исключения

- `w-full` / width контекста на Button в ячейке таблицы или toolbar
- Разметка из **design приложения** (не kit), если экран так уже устроен
- Явный запрос пользователя на другой type scale — тогда Typography **снаружи** action-host, не внутри