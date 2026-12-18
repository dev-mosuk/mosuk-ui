# Badge

Контейнер-обёртка для контрола с индикатором: счётчик, точка статуса, метка «новое». Визуал индикатора — `Badge.Dot`.

Импорт: `import { Badge } from '@mosuk/ui/components/Badge';`  
Legacy (deprecated): `@mosuk/ui/components/badge`.

## Когда использовать

- Иконка меню / вкладки с числом непрочитанных.
- Точка статуса на аватаре или кнопке (online, ошибка).
- Компактный счётчик на углу карточки.

Не используйте Badge как самостоятельную кнопку — оборачивайте реальный trigger (кнопку, ссылку).

## Anatomy

```tsx
<Badge>
  {children}
  <Badge.Dot />
</Badge>
```

## Usage

`Badge` — layout host (`mosuk-badge`). `Badge.Dot` принимает `variant`, `size`, `placement`, `press` и опционально children (число).

```tsx
import { Badge } from '@mosuk/ui/components/Badge';
import { Button } from '@mosuk/ui/components/Button';
import { Bell } from 'lucide-react';

export function InboxButton({ count }: { count: number }) {
  return (
    <Badge className="relative inline-flex">
      <Button size={8} variant="ghost" format="icon" aria-label="Уведомления">
        <Bell strokeWidth={2} />
      </Button>
      <Badge.Dot placement="top-right" variant="primary">
        {count > 9 ? '9+' : count}
      </Badge.Dot>
    </Badge>
  );
}
```

## Examples

### Точка без числа

```tsx
import { Badge } from '@mosuk/ui/components/Badge';

export function StatusDot() {
  return (
    <Badge className="relative inline-flex px-3 py-2 rounded-lg bg-zinc-100">
      Профиль
      <Badge.Dot placement="top-right" variant="primary" />
    </Badge>
  );
}
```

### Размер и вариант

```tsx
import { Badge } from '@mosuk/ui/components/Badge';

export function OutlineCount() {
  return (
    <Badge>
      <span>Сообщения</span>
      <Badge.Dot size={6} variant="outline">
        3
      </Badge.Dot>
    </Badge>
  );
}
```

### Углы размещения

```tsx
import { Badge } from '@mosuk/ui/components/Badge';

export function Placements() {
  return (
  <>
    <Badge.Dot placement="top-left" />
    <Badge.Dot placement="bottom-right" variant="secondary" />
  </>
  );
}
```

### Press на точке

```tsx
import { Badge } from '@mosuk/ui/components/Badge';

export function DotPress() {
  return <Badge.Dot press="scale" variant="ghost" />;
}
```

### Ghost-счётчик на кнопке

```tsx
import { Badge } from '@mosuk/ui/components/Badge';
import { Button } from '@mosuk/ui/components/Button';

export function GhostBadge() {
  return (
    <Badge>
      <Button size={8} variant="outline">
        Заказы
      </Button>
      <Badge.Dot variant="ghost" placement="top-right">
        2
      </Badge.Dot>
    </Badge>
  );
}
```

## Styling

### Props vs className

Внешний `Badge`: только layout (`relative`, padding карточки). Цвет и размер точки — props `Badge.Dot`.

### data-* (Badge.Dot)

| Атрибут | Источник |
| --- | --- |
| `data-variant` | `variant` |
| `data-size` | `size` |
| `data-press` | `press` |
| `data-placement` | `placement` |

### CSS variables (Badge.Dot)

| Переменная | Кто задаёт |
| --- | --- |
| `--badge-dot-size-prop` | prop `size` |
| `--badge-dot-size` | `@utility badge-dot-size-*` |
| `--badge-variant` | utilities на dot |
| `--badge-placement` | utilities |
| `--badge-press` | utilities |
| `--badge-dot-bg`, `--badge-dot-color`, `--badge-dot-border`, `--badge-dot-ring`, `--badge-dot-radius`, `--badge-dot-length` | module CSS |
| `--press-inline-size` | kit при `press` |

Не задавайте `--badge-dot-bg` на родителе.

### className

`Badge`: позиционирование обёртки. `Badge.Dot`: не перекрывайте `placement` кастомным `absolute`.

Дочерний trigger (кнопка, ссылка) остаётся фокусируемым; `Badge` не перехватывает клики.

## API

### Badge

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'span'`) |
| `ref` | `Ref<any>` |
| `style` | `CSSProperties` |
| `className` | `string` |
| `children` | `ReactNode` |

### Badge.Dot

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'span'`) |
| `size` | `number` (default `4`) |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` (default `'primary'`) |
| `placement` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` (default `'top-right'`) |
| `press` | `'none' \| 'scale' \| false` (default `'none'`) |
| `className` | `string` |
| `children` | `ReactNode` (число или пусто) |

## Accessibility

- Счётчик: при значении > 0 добавьте в `aria-label` trigger-а число («Уведомления, 3 непрочитанных»).
- Декоративная точка без смысла: `aria-hidden` на dot, смысл — в подписи host.
- Цвет статуса дублируйте текстом, не только цветом dot.
- Размещение `placement` не заменяет видимую подпись счётчика для assistive tech.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--badge-dot-bg' as string]: 'lime' }}>
  <Badge.Dot />
</div>
```

### Good

```tsx
<Badge.Dot variant="primary" />
```

### Bad

```tsx
<Badge.Dot className="bg-red-500 text-white" />
```

### Good

```tsx
<Badge.Dot variant="primary">5</Badge.Dot>
```

Оборачивайте только существующий видимый контрол; пустой `Badge` без children не несёт смысла для пользователя.