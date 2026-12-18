# useStorageLocal

Import: `@mosuk/ui/hooks/StorageLocal`

Legacy (deprecated): `@mosuk/ui/hooks/storage-local` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { useStorageLocal } from '@mosuk/ui/hooks/StorageLocal';
```

## Когда использовать

- Нужно реактивное состояние, синхронизированное с `localStorage`.
- Ключ изолирован, данные — JSON-совместимые объекты.
- CRUD через `create`, `read`, `update`, `delete` в компонентах.

Вне React — `StorageLocalService` из `@mosuk/ui/services/StorageLocal`.

## Как подключить

1. В клиентском компоненте: `useStorageLocal<T>(key)`.
2. Провайдер не требуется.
3. Не импортируйте внутренний singleton сервиса, если хватает хука.

```tsx
'use client';

import { useStorageLocal } from '@mosuk/ui/hooks/StorageLocal';

type Draft = { title: string };

export function DraftEditor() {
  const { value, update } = useStorageLocal<Draft>('post-draft');

  return (
    <input
      value={value?.title ?? ''}
      onChange={(e) => update({ title: e.target.value })}
    />
  );
}
```

## Usage

При монтировании хук читает ключ из `localStorage`. Мутации сразу обновляют storage и локальный state.

## Examples

### Создание записи

```tsx
'use client';

import { useStorageLocal } from '@mosuk/ui/hooks/StorageLocal';

export function RememberTab() {
  const { create } = useStorageLocal<{ tab: string }>('settings-tab');

  return (
    <button type='button' onClick={() => create({ tab: 'profile' })}>
      Запомнить вкладку
    </button>
  );
}
```

### Сброс

```tsx
'use client';

import { useStorageLocal } from '@mosuk/ui/hooks/StorageLocal';

export function ClearDraft() {
  const { delete: clear } = useStorageLocal('draft');

  return (
    <button type='button' onClick={() => clear()}>
      Очистить черновик
    </button>
  );
}
```

### Чтение после внешнего изменения

```tsx
'use client';

import { useStorageLocal } from '@mosuk/ui/hooks/StorageLocal';

export function SyncButton() {
  const { read, value } = useStorageLocal<number[]>('cart-ids');

  return (
    <>
      <button type='button' onClick={() => read()}>
        Синхронизировать
      </button>
      <span>{value?.length ?? 0} позиций</span>
    </>
  );
}
```

## Styling

Собственных CSS-файлов у хука нет.

## API

### `useStorageLocal<T>(key: string): UseStorageLocalProps<T>`

| Поле / метод | Тип |
| --- | --- |
| `value` | `T \| null` |
| `create` | `(value: T) => void` |
| `read` | `() => T \| null` |
| `update` | `(value: Partial<T>) => void` |
| `delete` | `() => void` |

## Accessibility

Хук не рендерит UI. Формы, построенные поверх `value`, должны иметь labels и не терять фокус при частых `update`.

## Anti-patterns

### Плохо: хранить в localStorage большие бинарные данные

```tsx
create({ blob: hugeBase64 });
```

### Хорошо

Метаданные и id; файлы — на сервере или IndexedDB.

### Плохо: один ключ для несвязанных фич

```tsx
useStorageLocal('app'); // и тема, и корзина, и черновик
```

### Хорошо

`useStorageLocal('cart')`, `useStorageLocal('draft-post')` отдельно.

### Плохо: `useStorageLocal` на серверном компоненте

### Хорошо

Файл с `'use client'`.

### Плохо: парсить localStorage вручную в каждом компоненте

### Хорошо

Хук или `StorageLocalService` для единого JSON-формата.

### Плохо: ожидать синхронизации между вкладками без `storage` event

Хук не слушает `window.storage` — при необходимости добавьте слушатель в продукте или вызовите `read()`.