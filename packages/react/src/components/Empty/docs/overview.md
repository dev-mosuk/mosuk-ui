# Empty

Импорт:

```tsx
import { Empty } from '@mosuk/ui/components/Empty';
```

Устаревший путь (deprecated): `@mosuk/ui/components/empty`.

## Когда использовать

- Пустое состояние списка, таблицы, поиска: иконка, заголовок, пояснение, одно-два действия.
- Внутри `Card`-подобного host с вертикальным стеком; не заменяет `Kanban.Empty` (локальный плейсхолдер колонки).

## Anatomy

Из `index.ts`:

```tsx
<Empty>
  <Empty.Icon>{/* lucide SVG */}</Empty.Icon>
  <Empty.Subject>Заголовок</Empty.Subject>
  <Empty.Comment>Пояснение</Empty.Comment>
  <Empty.Button>Действие</Empty.Button>
</Empty>
```

`Empty.ENUMS`: `Variant`, `Animation`, `Press` (как у Card).

## Usage

Слоты — только публичные части. Текст в `Subject` / `Comment` через Typography API этих частей, не произвольный `Typography` снаружи без слота.

```tsx
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';

export default function NoItems({ onCreate }: { onCreate: () => void }) {
  return (
    <Empty variant='primary'>
      <Empty.Icon>
        <Inbox strokeWidth={1.5} />
      </Empty.Icon>
      <Empty.Subject type='h4'>Пока пусто</Empty.Subject>
      <Empty.Comment variant='tertiary' type='p3'>
        Добавьте первый элемент, чтобы начать работу.
      </Empty.Comment>
      <Empty.Button variant='primary' size={8} onClick={onCreate}>
        Создать
      </Empty.Button>
    </Empty>
  );
}
```

## Examples

### Минимум

```tsx
import { Search } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';

export default function NoResults() {
  return (
    <Empty>
      <Empty.Icon>
        <Search strokeWidth={1.5} />
      </Empty.Icon>
      <Empty.Subject>Ничего не найдено</Empty.Subject>
    </Empty>
  );
}
```

### Два действия

```tsx
import { FolderOpen } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';

export default function FolderEmpty() {
  return (
    <Empty>
      <Empty.Icon>
        <FolderOpen strokeWidth={1.5} />
      </Empty.Icon>
      <Empty.Subject>Нет файлов</Empty.Subject>
      <Empty.Comment type='p3' variant='tertiary'>
        Загрузите документ или создайте папку.
      </Empty.Comment>
      <div className="flex gap-2 justify-center flex-wrap">
        <Empty.Button variant='primary' size={8}>Загрузить</Empty.Button>
        <Empty.Button variant='outline' size={8}>Папка</Empty.Button>
      </div>
    </Empty>
  );
}
```

### Ошибка загрузки

```tsx
import { WifiOff } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';

export default function Offline({ onRetry }: { onRetry: () => void }) {
  return (
    <Empty variant='secondary' press='scale'>
      <Empty.Icon>
        <WifiOff strokeWidth={1.5} />
      </Empty.Icon>
      <Empty.Subject>Нет сети</Empty.Subject>
      <Empty.Comment variant='tertiary' type='p3'>
        Проверьте подключение и повторите попытку.
      </Empty.Comment>
      <Empty.Button size={8} variant='secondary' onClick={onRetry}>
        Повторить
      </Empty.Button>
    </Empty>
  );
}
```

### Полиморфный корень

```tsx
import { Empty } from '@mosuk/ui/components/Empty';

export default function AsArticle() {
  return (
    <Empty as='article' className='w-full'>
      <Empty.Subject as='h2' type='h4'>
        Раздел недоступен
      </Empty.Subject>
    </Empty>
  );
}
```

## Styling

| Часть | Props | `className` |
| --- | --- | --- |
| `Empty` | `variant`, `animation`, `press`, `isDisabled` (Card) | layout контейнера (`w-full`, `min-h-*`) |
| `Empty.Icon` | — | редко; размер иконки задаёт kit |
| `Empty.Subject` / `Comment` | Typography props | выравнивание, truncate |
| `Empty.Button` | Button props | не оборачивать в лишний div с button-стилями |

**CSS на host Empty** (`styles.module.css`):

| Переменная | Кто задаёт |
| --- | --- |
| `--empty-icon` | Kit / variant иконки |

Card-токены (`variant`, `press`) — через props `Empty`, не CSS на wrapper.

`data-*`: наследуются от Card (variant, press, disabled).

## API

### `Empty` (`EmptyProps<C>` = `CardProps<C>`)

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | `ElementType` | default `'section'` |
| `ref` | `Ref` | |
| `variant` | Card Variant | Визуал плашки |
| `animation` | Card Animation | |
| `press` | Card Press \| `false` | |
| `isDisabled` | `boolean` | |
| `style` | `CSSProperties` | |
| `className` | `string` | |
| `onPointerDown` | handler | |
| `children` | `ReactNode` | слоты |
| … | `PropsOf<C>` без конфликтующих | |

### `Empty.Icon`

| Prop | Тип | Описание |
| --- | --- | --- |
| `className` | `string` | |
| `children` | `ReactElement<SVGAttributes<SVGSVGElement>>` | обязательная lucide/svg |
| … | `SVGAttributes` без `children`, `className` | |

### `Empty.Subject` / `Empty.Comment`

Тип: `TypographyProps<C>` (default `p`): `as`, `ref`, `type`, `align`, `weight`, `lineHeight`, `variant`, `animation`, `press`, `isMuted`, `isTruncate`, `style`, `className`, `onPointerDown`, `children`, + `PropsOf<C>`.

### `Empty.Button`

Тип: `ButtonProps<C>`: `as`, `ref`, `size`, `format`, `variant`, `animation`, `press`, `type`, `isDisabled`, `isLoading`, `isActive`, `style`, `className`, `onPointerDown`, `children`, + `PropsOf<C>`.

## Accessibility

- Корень `section` (или `as`) — landmark; при одном Empty на view достаточно.
- `Empty.Subject` — заголовок (`type='h4'` или `as='h2'` по иерархии страницы).
- Кнопки — только `Empty.Button` с видимым текстом или `aria-label` на icon-format (избегайте icon-only без label).
- `isDisabled` на Empty блокирует press-эффекты Card.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--empty-icon' as string]: 'red' }}>
  <Empty>
    <Empty.Icon><Inbox /></Empty.Icon>
  </Empty>
</div>
```

### Good

```tsx
<Empty>
  <Empty.Icon><Inbox strokeWidth={1.5} /></Empty.Icon>
  <Empty.Subject>…</Empty.Subject>
</Empty>
```

### Bad

```tsx
<Empty>
  <Typography type="h4">Заголовок</Typography>
</Empty>
```

### Good

```tsx
<Empty>
  <Empty.Subject type="h4">Заголовок</Empty.Subject>
</Empty>
```