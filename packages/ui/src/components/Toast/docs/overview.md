# Toast

Импорт:

```tsx
import { Toast } from '@mosuk/ui/components/Toast';
```

Устаревший путь (deprecated): `@mosuk/ui/components/toast`.

Уведомления в viewport обычно через `toastsService` (`@mosuk/ui/services/Toasts`) и `Toast.Item`; `Toast` — корень одного уведомления на Base UI Toast.

## Когда использовать

- Краткие статусы: успех, ошибка, предупреждение; не для длинных форм.
- `Toast.Item` — рендер записи из очереди toasts с type/title/description.
- `Toast.Close` — закрытие внутри кастомного layout.

## Anatomy

```tsx
<Toast toast={…}>
  {/* контент */}
  <Toast.Close />
</Toast>

<Toast.Item toast={…} />
```

Части: `Toast`, `Toast.Close`, `Toast.Item`.

## Usage

```tsx
import classNames from 'classnames';
import { CircleCheck } from 'lucide-react';
import { Toast } from '@mosuk/ui/components/Toast';
import { toastsService } from '@mosuk/ui/services/Toasts';

export function notifySaved() {
  toastsService.custom(
    <Toast className={classNames('p-4')}>
      <Toast.Item
        toast={{
          type: 'success',
          title: 'Сохранено',
          description: 'Изменения применены',
        }}
      />
    </Toast>,
  );
}
```

## Examples

### Item с типом

```tsx
import { Toast } from '@mosuk/ui/components/Toast';

export default function SuccessToast({ toast }: { toast: Parameters<typeof Toast.Item>[0]['toast'] }) {
  return (
    <Toast toast={toast}>
      <Toast.Item toast={toast} />
    </Toast>
  );
}
```

### Кастомный контент и Close

```tsx
import { Toast } from '@mosuk/ui/components/Toast';

export default function CustomToast({ toast }: { toast: NonNullable<Parameters<typeof Toast>[0]['toast']> }) {
  return (
    <Toast toast={toast}>
      <p>{toast.title}</p>
      <Toast.Close aria-label='Закрыть' />
    </Toast>
  );
}
```

### Disabled root

```tsx
import { Toast } from '@mosuk/ui/components/Toast';

export default function DisabledToast({ toast }: { toast: NonNullable<Parameters<typeof Toast>[0]['toast']> }) {
  return (
    <Toast toast={toast} isDisabled>
      <Toast.Item toast={toast} />
    </Toast>
  );
}
```

### Через сервис (preview)

```tsx
import { Toast } from '@mosuk/ui/components/Toast';
import { toastsService } from '@mosuk/ui/services/Toasts';

export function showPrimary() {
  toastsService.custom(
    <Toast>
      <Toast.Item toast={{ type: 'primary', title: 'Новое сообщение' }} />
    </Toast>,
  );
}
```

## Styling

| Prop / часть | Эффект |
| --- | --- |
| `Toast` `className` | layout карточки (padding, shadow на host с классом `mosuk-toast`) |
| `data-disabled` | `isDisabled` |
| `Toast.Item` | type → `data-type` / utilities `toast-type-*` внутри kit |

**CSS-переменные** (`.toast`, не wrapper):

| Переменная | Кто задаёт |
| --- | --- |
| `--toast-bg`, `--toast-color`, `--toast-border`, `--toast-radius`, `--toast-shadow` | Kit / `data-variant` |
| `--toast-gap` | Kit (stack viewport) |
| `--toast-type`, `--toast-variant` | Utilities internal |
| `--toast-index`, `--toast-swipe-movement-x/y`, `--toast-offset-y` | Viewport / runtime |

Потребитель не задаёт `--toast-index` на родителе.

## API

### `Toast`

| Prop | Тип | Описание |
| --- | --- | --- |
| `toast` | BaseUiToast.Root.Props['toast'] | Объект toast (обязателен для отображения root) |
| `isOpen` | `boolean` | default open |
| `isDisabled` | `boolean` | `aria-disabled`, `data-disabled` |
| `children` | `ReactNode` | |
| … | Omit BaseUiToast.Root.Props, `open`/`disabled` deprecated | |

### `Toast.Item`

| Prop | Тип | Описание |
| --- | --- | --- |
| `toast` | `ToastItemToast` | `type?`, `title?`, `description?`, `data?` + поля Base UI |

### `Toast.Close`

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | `ElementType` | default button |
| `ref` | `Ref` | |
| `isDisabled` | `boolean` | |
| `className` | `string` | |
| `style` | `CSSProperties` | |
| `children` | `ReactNode` | |
| … | `PropsOf<C>` | |

## Accessibility

- Кнопка закрытия — `Toast.Close` с доступным именем.
- Не полагайтесь только на цвет `type`; передавайте `title` / `description`.
- `isDisabled` — блокирует взаимодействие, не удаляет из DOM (поведение Base UI).

## Anti-patterns

### Bad

```tsx
<div style={{ ['--toast-bg' as string]: '#fff' }}>
  <Toast toast={t}><Toast.Item toast={t} /></Toast>
</div>
```

### Good

```tsx
<Toast toast={t} className="p-4">
  <Toast.Item toast={{ ...t, type: 'success', title: 'Готово' }} />
</Toast>
```

### Bad

```tsx
<Toast open disabled>
```

### Good

```tsx
<Toast isOpen isDisabled>
```