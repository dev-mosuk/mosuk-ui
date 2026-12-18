# ToastsProvider

Import: `@mosuk/ui/providers/Toasts`

Legacy (deprecated): `@mosuk/ui/providers/toasts` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { ToastsProvider } from '@mosuk/ui/providers/Toasts';
import { useToasts } from '@mosuk/ui/hooks/Toasts';
import { Toast } from '@mosuk/ui/components/Toast';
```

## Когда использовать

- На странице или в приложении нужны всплывающие уведомления.
- Компоненты вызывают `useToasts()` или синглтон `toastsService`.
- Нужен один менеджер toast для viewport и императивного API.

## Как подключить

1. Оберните клиентское дерево в `ToastsProvider`.
2. Смонтируйте UI viewport (компонент `Toast` из kit по документации Toast).
3. В компонентах — `useToasts()`; вне React — `toastsService` после регистрации менеджера провайдером.

Не импортируйте `ToastsContext` из внутренних путей пакета.

```tsx
'use client';

import { ToastsProvider } from '@mosuk/ui/providers/Toasts';
import { Toast } from '@mosuk/ui/components/Toast';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastsProvider>
      {children}
      <Toast.Viewport />
    </ToastsProvider>
  );
}
```

## Usage

`ToastsProvider` создаёт менеджер Base UI Toast, прокидывает его в контекст и регистрирует в `toastsService`, чтобы императивные вызовы работали из любого места после монтирования провайдера.

Props провайдера минимальны: только `children`.

## Examples

### Минимальная обвязка

```tsx
'use client';

import { ToastsProvider } from '@mosuk/ui/providers/Toasts';

export function Root({ children }: { children: React.ReactNode }) {
  return <ToastsProvider>{children}</ToastsProvider>;
}
```

### Вместе с хуком

```tsx
'use client';

import { ToastsProvider } from '@mosuk/ui/providers/Toasts';
import { useToasts } from '@mosuk/ui/hooks/Toasts';

function Notify() {
  const { toast } = useToasts();
  return (
    <button type='button' onClick={() => toast.success('Готово')}>
      Показать
    </button>
  );
}

export function Demo() {
  return (
    <ToastsProvider>
      <Notify />
    </ToastsProvider>
  );
}
```

### Сервис вне компонента

```tsx
import { toastsService } from '@mosuk/ui/services/Toasts';

// после монтирования ToastsProvider:
export function onNetworkError() {
  toastsService.danger('Нет сети');
}
```

## Styling

У провайдера собственных CSS-файлов нет; стили toast — у компонента `Toast` и опций `variant`.

## API

### `ToastsProvider`

| Prop | Тип | Описание |
| --- | --- | --- |
| `children` | `ReactNode` | Дерево, внутри которого доступны хук и сервис. |

### Контекст (через `useToasts`)

| Поле | Тип |
| --- | --- |
| `manager` | Менеджер Base UI или `null` |
| `toast` | `ToastsApi` |

См. `@mosuk/ui/services/Toasts` для полного описания `ToastsApi` и `ToastOptions`.

## Accessibility

- Viewport toast должен быть в DOM (компонент Toast), иначе сообщения не попадут в accessibility tree.
- Ограничивайте одновременное число toast, чтобы screen reader не зачитывал длинную очередь.
- Действия в toast — настоящие кнопки с текстом в `ToastAction.children`.

## Anti-patterns

### Плохо: показывать toast без viewport

```tsx
<ToastsProvider>
  <Page />
</ToastsProvider>
```

### Хорошо

Добавьте `Toast.Viewport` (или эквивалент из доки Toast).

### Плохо: два провайдера на странице

Два менеджера ломают `toastsService`.

### Хорошо

Один `ToastsProvider` на корень.

### Плохо: `window.alert` для UX kit

### Хорошо

`useToasts().toast` или `toastsService`.