# useToasts

Import: `@mosuk/ui/hooks/Toasts`

Legacy (deprecated): `@mosuk/ui/hooks/toasts` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { useToasts } from '@mosuk/ui/hooks/Toasts';
import { ToastsProvider } from '@mosuk/ui/providers/Toasts';
```

## Когда использовать

- Нужно показывать toast из React-компонентов с доступом к UI-менеджеру Base UI.
- Сообщения должны идти через единый `ToastsApi` (типы primary, success, warning, danger, custom).
- Вы уже обернули приложение в `ToastsProvider` и компонент `Toast` из kit для viewport.

Для императивных вызовов вне React (утилиты, сервисы) используйте `toastsService` из `@mosuk/ui/services/Toasts` вместе с тем же провайдером.

## Как подключить

1. Смонтируйте `ToastsProvider` и рендер viewport тостов (см. доку `ToastsProvider`).
2. Вызовите `useToasts()` в клиентском компоненте.
3. Используйте поле `toast` — это объект `ToastsApi`; не импортируйте внутренний `ToastsContext`.

```tsx
'use client';

import { useToasts } from '@mosuk/ui/hooks/Toasts';
import { ToastsProvider } from '@mosuk/ui/providers/Toasts';

export function App({ children }: { children: React.ReactNode }) {
  return <ToastsProvider>{children}</ToastsProvider>;
}

export function SaveButton() {
  const { toast } = useToasts();

  return (
    <button
      type='button'
      onClick={() => toast.success('Сохранено')}
    >
      Сохранить
    </button>
  );
}
```

## Usage

Хук возвращает `{ manager, toast }`. Для типичных сценариев достаточно `toast.default`, `toast.success`, `toast.danger` и т.д. Методы возвращают `string | undefined` — id toast, если менеджер готов.

Перегрузки: можно передать объект `ToastOptions` или subject первым аргументом и options вторым.

## Examples

### Успех после мутации

```tsx
'use client';

import { useToasts } from '@mosuk/ui/hooks/Toasts';

export function useSaveProfile() {
  const { toast } = useToasts();

  return async function save() {
    await fetch('/api/profile', { method: 'POST' });
    toast.success('Профиль обновлён');
  };
}
```

### Toast с действием

```tsx
'use client';

import { useToasts } from '@mosuk/ui/hooks/Toasts';
import { Button } from '@mosuk/ui/components/Button';

export function UndoDemo() {
  const { toast } = useToasts();

  return (
    <Button
      size={8}
      variant='secondary'
      onClick={() =>
        toast.default({
          subject: 'Элемент удалён',
          action: {
            children: 'Отменить',
            variant: 'primary',
            onPress: () => toast.close(),
          },
        })
      }
    >
      Удалить
    </Button>
  );
}
```

### Закрытие по id

```tsx
'use client';

import { useToasts } from '@mosuk/ui/hooks/Toasts';

export function LongTask() {
  const { toast } = useToasts();

  async function run() {
    const id = toast.primary('Выполняем…');
    await job();
    if (id) toast.close(id);
    toast.success('Готово');
  }

  return <button type='button' onClick={run}>Старт</button>;
}
```

## Styling

У хука собственных CSS-файлов нет; оформление toast задаётся компонентом `Toast` и `variant` в `ToastOptions`.

## API

### `useToasts(): UseToastsProps`

| Поле | Тип | Описание |
| --- | --- | --- |
| `manager` | `ReturnType<typeof createToastManager> \| null` | Низкоуровневый менеджер Base UI; обычно не нужен в UI-коде. |
| `toast` | `ToastsApi` | Императивное API показа и закрытия. |

### `ToastsApi` (поле `toast`)

| Метод | Описание |
| --- | --- |
| `default(options)` / `default(subject, options?)` | Нейтральный toast. |
| `primary(...)` | Акцентный. |
| `success(...)` | Успех. |
| `warning(...)` | Предупреждение. |
| `danger(...)` | Ошибка. |
| `custom(content)` | Произвольный React-узел. |
| `close(id?)` | Закрывает один или все. |

### `ToastOptions`

| Поле | Тип | Описание |
| --- | --- | --- |
| `subject` | `ReactNode` | Заголовок. |
| `comment` | `ReactNode` | Подзаголовок. |
| `icon` | `ReactNode` | Иконка. |
| `action` | `ToastAction` | Кнопка действия (`children`, `onPress`, `variant`). |
| `variant` | `ToastVariant` | Визуальный вариант host. |

## Accessibility

- Текст `subject` / `comment` должен быть читаемым без опоры только на цвет варианта.
- Если есть `action`, подпись кнопки передаётся через `action.children`, а не только иконкой.
- Не спамьте несколькими toast подряд — объединяйте сообщения или закрывайте предыдущие через `close`.

## Anti-patterns

### Плохо: вызов без провайдера

```tsx
const { toast } = useToasts(); // throws
```

### Хорошо

```tsx
<ToastsProvider>
  <SaveButton />
</ToastsProvider>
```

### Плохо: дублировать `alert` и toast

```tsx
alert('Ошибка');
toast.danger('Ошибка');
```

### Хорошо

```tsx
toast.danger('Не удалось сохранить');
```

### Плохо: импорт сервиса в компоненте вместо хука без причины

Если компонент уже под провайдером, используйте `useToasts` для согласованности с `manager`.