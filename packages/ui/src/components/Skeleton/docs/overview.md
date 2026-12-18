# Skeleton

Импорт (рекомендуется):

```tsx
import { Skeleton } from '@mosuk/ui/components/Skeleton';
```

Устаревший путь (deprecated): `@mosuk/ui/components/skeleton` — тот же API, используйте PascalCase.

## Когда использовать

- Плейсхолдер контента при загрузке данных (карточки, списки, профили), когда известна примерная геометрия блоков.
- Скелетон поверх уже смонтированной разметки: несколько `Skeleton` с `className` задают ширину/высоту и скругление, без копирования стилей kit в обёртку.
- Состояние `pointer-events: none` у корня — интерактив не блокируется родительским overlay, если нужна только визуальная заглушка.

Не заменяет `ProgressBar` / `ProgressCircle` для измеримого прогресса и не используется как кнопка или ссылка (`as` — только для семантики разметки).

## Anatomy

Публичный API из `index.ts`:

```tsx
<Skeleton /> // корень; ENUMS: Animation, Variant
```

Слотов compound нет — один host-компонент.

## Usage

Внешний layout (flex/grid, gap, max-width) — на родителе. Форма плейсхолдера — `className` на `Skeleton` (`w-*`, `h-*`, `rounded-*`). Внешний вид анимации и контраста — props `animation`, `variant`.

```tsx
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function CardSkeleton() {
  return (
    <div className={classNames('flex flex-col', 'w-full max-w-md', 'gap-3')}>
      <Skeleton className={classNames('w-2/5 h-5', 'rounded-full')} />
      <Skeleton className={classNames('w-full h-4', 'rounded-full')} />
      <Skeleton
        animation={Skeleton.ENUMS.Animation.Pulse}
        variant={Skeleton.ENUMS.Variant.Secondary}
        className={classNames('w-full h-24', 'rounded-xl')}
      />
    </div>
  );
}
```

## Examples

### Базовая полоса текста

```tsx
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function TextLines() {
  return (
  <Skeleton
    animation='shimmer'
    className={classNames('w-full h-4', 'rounded-full')}
  />
  );
}
```

### Аватар и подпись

```tsx
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function ProfileRow() {
  return (
    <div className={classNames('flex items-center', 'gap-3')}>
      <Skeleton className={classNames('size-12', 'rounded-full')} />
      <div className={classNames('flex flex-col flex-1', 'gap-2')}>
        <Skeleton className={classNames('w-1/3 h-4', 'rounded-full')} />
        <Skeleton variant='secondary' className={classNames('w-2/3 h-3', 'rounded-full')} />
      </div>
    </div>
  );
}
```

### Сетка карточек

```tsx
import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function GridSkeleton() {
  return (
    <div className={classNames('grid grid-cols-2', 'gap-4', 'w-full')}>
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton
          key={index}
          className={classNames('w-full h-28', 'rounded-2xl')}
        />
      ))}
    </div>
  );
}
```

## Styling

| Способ | Что меняет |
| --- | --- |
| `animation` | `data-animation`: `shimmer` \| `pulse` |
| `variant` | `data-variant`: `primary` \| `secondary` |
| `className` | Только геометрия и layout на host (`width`, `height`, `border-radius`, margin). Не задавайте `background-color` поверх kit. |
| `as` | Полиморфный тег; классы `mosuk-skeleton` и модуль сохраняются. |

**CSS-переменные** (задаёт только стили kit на элементе `.skeleton`, не на внешней обёртке):

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--skeleton-bg` | Kit (`:root`, `data-variant`, dark theme) | Фон плейсхолдера |
| `--skeleton-shimmer` | Kit | Цвет блика shimmer |
| `--skeleton-variant` | Utility `skeleton-variant-*` (внутренний триггер) | Не выставлять потребителю на wrapper |
| `--skeleton-animation` | Utility `skeleton-animation-*` | Не выставлять потребителю на wrapper |

Utilities (`skeleton-variant-primary`, `skeleton-animation-shimmer`, …) дублируют props; предпочитайте props.

`prefers-reduced-motion`: анимации ослабляются в CSS модуля.

## API

### `Skeleton`

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'div'` | Тег корня |
| `ref` | `Ref` | — | Ref на DOM/as |
| `animation` | `'shimmer' \| 'pulse'` | `'shimmer'` | Анимация |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Контраст фона |
| `className` | `string` | — | Геометрия плейсхолдера |
| `children` | `ReactNode` | — | Обычно пусто |
| … | `PropsOf<C>` без `as`, `ref`, `color`, `className`, `children` | — | Нативные атрибуты host-тега |

### `Skeleton.ENUMS`

- `Animation`: `shimmer`, `pulse`
- `Variant`: `primary`, `secondary`

## Accessibility

- Декоративный скелетон не должен быть единственным текстом на странице: у контейнера загрузки задайте `aria-busy="true"` и по готовности данных уберите скелетоны.
- Не используйте `Skeleton` как focusable control; не ставьте `tabIndex` для «заглушки».
- При `prefers-reduced-motion` kit снижает движение — не дублируйте агрессивные CSS-анимации снаружи.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--skeleton-bg' as string]: '#eee' }}>
  <Skeleton className="w-full h-4" />
</div>
```

### Good

```tsx
<Skeleton variant="secondary" className="w-full h-4 rounded-full" />
```

### Bad

```tsx
<Skeleton className="bg-zinc-300 animate-pulse w-full h-4" />
```

### Good

```tsx
<Skeleton animation="pulse" className="w-full h-4 rounded-full" />
```