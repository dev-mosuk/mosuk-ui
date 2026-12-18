# toastsService

Import: `@mosuk/ui/services/Toasts`

Legacy (deprecated): `@mosuk/ui/services/toasts` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { toastsService, ToastsService } from '@mosuk/ui/services/Toasts';
import { ToastsProvider } from '@mosuk/ui/providers/Toasts';
```

## Когда использовать

- Нужно показать toast из модуля без React (fetch-обёртка, store, обработчик события).
- Уже смонтирован `ToastsProvider`, который регистрирует менеджер в сервисе.
- Требуется тот же API, что у `useToasts().toast`.

В чисто компонентном коде предпочтительнее `useToasts`, чтобы не зависеть от порядка монтирования провайдера.

## Как подключить

1. Смонтируйте `ToastsProvider` и viewport `Toast` в приложении.
2. Импортируйте `toastsService` из публичного subpath.
3. Вызывайте методы после гидратации клиента; до регистрации менеджера вызовы могут вернуть `undefined`.
4. Не импортируйте внутренний `service.ts` напрямую — только `@mosuk/ui/services/Toasts`.

```tsx
'use client';

import { ToastsProvider } from '@mosuk/ui/providers/Toasts';
import { toastsService } from '@mosuk/ui/services/Toasts';

export function bootstrap() {
  return (
    <ToastsProvider>
      <App />
    </ToastsProvider>
  );
}

export function reportError(message: string) {
  toastsService.danger(message);
}
```

## Usage

`toastsService` реализует `ToastsApi`: типизированные методы `default`, `primary`, `success`, `warning`, `danger`, `custom`, `close`. Enum типов доступен как `ToastsService.ENUMS.Type` и `ToastsService.ENUMS.Variant`.

## Examples

### Ошибка сети в fetch

```tsx
import { toastsService } from '@mosuk/ui/services/Toasts';

export async function apiGet(url: string) {
  const res = await fetch(url);
  if (!res.ok) {
    toastsService.danger('Сервер вернул ошибку');
    throw new Error(String(res.status));
  }
  return res.json();
}
```

### Кастомный контент

```tsx
import { toastsService } from '@mosuk/ui/services/Toasts';

export function showUploadProgress() {
  toastsService.custom(
    <div>
      <strong>Загрузка</strong>
      <p>42%</p>
    </div>,
  );
}
```

### Закрытие по id

```tsx
import { toastsService } from '@mosuk/ui/services/Toasts';

export async function longJob() {
  const id = toastsService.primary('Подождите…');
  await work();
  if (id) toastsService.close(id);
  toastsService.success('Готово');
}
```

## Styling

Собственных CSS-файлов у сервиса нет.

## API

### `toastsService: ToastsServiceProps`

Наследует `ToastsApi` и добавляет:

| Метод | Описание |
| --- | --- |
| `manager(manager)` | Внутренняя регистрация; вызывается провайдером, не приложением. |

### `ToastsApi`

| Метод | Возврат | Описание |
| --- | --- | --- |
| `default` / `primary` / `success` / `warning` / `danger` | `string \| undefined` | Показ toast соответствующего типа. |
| `custom(content)` | `string \| undefined` | Произвольный узел. |
| `close(id?)` | `void` | Закрыть один id или все. |

### `ToastOptions`

| Поле | Тип |
| --- | --- |
| `subject` | `ReactNode` |
| `comment` | `ReactNode` |
| `icon` | `ReactNode` |
| `action` | `ToastAction` |
| `variant` | `ToastVariant` |

### `ToastAction`

| Поле | Тип |
| --- | --- |
| `children` | `ReactNode` |
| `onPress` | `() => void` |
| `variant` | `primary \| secondary \| tertiary \| outline \| ghost` |
| `className` | `string` |

### Enums

| Enum | Значения |
| --- | --- |
| `ToastType` | `default`, `primary`, `success`, `warning`, `danger`, `custom` |
| `ToastVariant` | `primary`, `secondary`, `tertiary` |

## Accessibility

- Сервис не рендерит DOM; доступность обеспечивает компонент Toast в дереве провайдера.
- Текстовые сообщения передавайте в `subject` / `comment`, не только через иконку.
- Для критичных ошибок дублируйте сигнал в интерфейсе страницы, не только toast.

## Anti-patterns

### Плохо: вызов до `ToastsProvider`

```tsx
toastsService.success('Приложение стартует'); // manager null
```

### Хорошо

Вызывать после монтирования провайдера на клиенте.

### Плохо: второй синглтон toast в приложении

### Хорошо

Только `toastsService` + kit Toast.

### Плохо: импорт `@/services/Toasts/service`

### Хорошо

`@mosuk/ui/services/Toasts`