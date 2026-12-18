# StorageCookieService

Import: `@mosuk/ui/services/StorageCookie`

Legacy (deprecated): `@mosuk/ui/services/storage-cookie` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { StorageCookieService } from '@mosuk/ui/services/StorageCookie';
```

## Когда использовать

- Императивная запись/чтение JSON в cookie на клиенте (middleware, утилиты, обработчики).
- Нужен singleton с методами `create`, `read`, `update`, `delete`.
- React-компонентам удобнее `useStorageCookie` из `@mosuk/ui/hooks/StorageCookie`.

## Как подключить

1. Импортируйте `StorageCookieService` из публичного subpath.
2. Получите экземпляр через `getInstance()` (паттерн синглтона kit).
3. Не импортируйте файлы `@/services/StorageCookie/service` напрямую.

```tsx
import { StorageCookieService } from '@mosuk/ui/services/StorageCookie';

const storage = StorageCookieService.getInstance();

export function setFeatureFlag(enabled: boolean) {
  storage.create('feature-x', { enabled }, { path: '/', sameSite: 'Lax' });
}
```

## Usage

Значения сериализуются в JSON. `update` мержит partial в существующий объект по ключу. `delete` принимает опциональный `config` для атрибутов удаления.

## Examples

### Чтение при старте клиента

```tsx
import { StorageCookieService } from '@mosuk/ui/services/StorageCookie';

const storage = StorageCookieService.getInstance();

export function readThemeCookie(): 'light' | 'dark' | null {
  return storage.read<'light' | 'dark'>('theme');
}
```

### Обновление с secure

```tsx
import { StorageCookieService } from '@mosuk/ui/services/StorageCookie';

const storage = StorageCookieService.getInstance();

export function patchSession(partial: { userId?: string }) {
  storage.update('session', partial, { secure: true, sameSite: 'Strict' });
}
```

### Удаление

```tsx
import { StorageCookieService } from '@mosuk/ui/services/StorageCookie';

const storage = StorageCookieService.getInstance();

export function clearConsent() {
  storage.delete('consent', { path: '/' });
}
```

## Styling

Собственных CSS-файлов у сервиса нет.

## API

### `StorageCookieService.getInstance()`

Возвращает `StorageCookieServiceInterface`.

| Метод | Сигнатура |
| --- | --- |
| `create` | `<T>(key, value, config?) => void` |
| `read` | `<T>(key) => T \| null` |
| `update` | `<T>(key, value: Partial<T>, config?) => void` |
| `delete` | `(key, config?) => void` |

### `StorageCookieServiceConfig`

| Поле | Тип | Назначение |
| --- | --- | --- |
| `secure` | `boolean` | Только HTTPS. |
| `sameSite` | `'Lax' \| 'Strict' \| 'None'` | Политика SameSite. |
| `expires` | `number` | Срок жизни. |
| `path` | `string` | Путь cookie. |
| `domain` | `string` | Домен. |

## Accessibility

Сервис не влияет на a11y напрямую; UI, который вы строите поверх cookie, должен быть доступным.

## Anti-patterns

### Плохо: хранить секреты в cookie без `secure`

### Хорошо

`{ secure: true, sameSite: 'Strict' }` для чувствительных данных.

### Плохо: дублировать парсинг `document.cookie` в приложении

### Хорошо

Методы сервиса или хук.

### Плохо: вызывать на сервере без проверки `document`

Сервис рассчитан на клиент.