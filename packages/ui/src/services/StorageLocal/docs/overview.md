# StorageLocalService

Import: `@mosuk/ui/services/StorageLocal`

Legacy (deprecated): `@mosuk/ui/services/storage-local` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { StorageLocalService } from '@mosuk/ui/services/StorageLocal';
```

## Когда использовать

- Императивный доступ к `localStorage` (инициализация, скрипты, non-React модули).
- Тот же JSON CRUD, что у `useStorageLocal`.
- Singleton на всё приложение.

## Как подключить

1. `StorageLocalService.getInstance()` из публичного subpath.
2. В React-компонентах предпочитайте `useStorageLocal` для реактивности.
3. Не импортируйте `@/services/StorageLocal/service`.

```tsx
import { StorageLocalService } from '@mosuk/ui/services/StorageLocal';

const storage = StorageLocalService.getInstance();

export function persistCart(ids: string[]) {
  storage.create('cart', { ids });
}
```

## Usage

Методы `create`, `read`, `update`, `delete` работают с JSON. `update` мержит partial.

## Examples

### Миграция ключа

```tsx
import { StorageLocalService } from '@mosuk/ui/services/StorageLocal';

const storage = StorageLocalService.getInstance();

export function migrateV1toV2() {
  const legacy = storage.read<{ name: string }>('user-v1');
  if (legacy) {
    storage.create('user-v2', legacy);
    storage.delete('user-v1');
  }
}
```

### Прочитать без React

```tsx
import { StorageLocalService } from '@mosuk/ui/services/StorageLocal';

const storage = StorageLocalService.getInstance();

export function getSidebarCollapsed(): boolean {
  return storage.read<{ collapsed: boolean }>('sidebar')?.collapsed ?? false;
}
```

## Styling

Собственных CSS-файлов у сервиса нет.

## API

### `StorageLocalServiceInterface`

| Метод | Сигнатура |
| --- | --- |
| `create` | `<T>(key, value) => void` |
| `read` | `<T>(key) => T \| null` |
| `update` | `<T>(key, value: Partial<T>) => void` |
| `delete` | `(key) => void` |

## Accessibility

Не применимо к сервису; UI должен оставаться доступным при чтении/записи.

## Anti-patterns

### Плохо: обход сервиса прямым `localStorage.setItem` с разным форматом

```ts
localStorage.setItem('x', String(value));
```

### Хорошо

`storage.create('x', value)` — JSON как в хуке.

### Плохо: вызов в SSR без guard

```ts
export function getServerSideProps() {
  StorageLocalService.getInstance().read('x');
}
```

### Хорошо

Только в client effects или `'use client'` модулях.

### Плохо: два singleton-паттерна в приложении

### Хорошо

`getInstance()` kit, не свой класс поверх localStorage.

### Плохо: `update` с полной заменой объекта вместо partial

Сервис мержит partial — передавайте только изменённые поля.

### Хорошо

`storage.update('user', { name: 'Ann' })`.