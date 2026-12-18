# useStorageCookie

Import: `@mosuk/ui/hooks/StorageCookie`

Legacy (deprecated): `@mosuk/ui/hooks/storage-cookie` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { useStorageCookie } from '@mosuk/ui/hooks/StorageCookie';
```

## Когда использовать

- Нужно хранить небольшие JSON-данные в cookie с реактивным состоянием в компоненте.
- Значение должно обновляться при внешних изменениях cookie (хук опрашивает раз в секунду).
- CRUD через единый API: `create`, `read`, `update`, `delete`.

Для императивного доступа без React используйте `StorageCookieService` из `@mosuk/ui/services/StorageCookie`.

## Как подключить

1. Вызовите `useStorageCookie<T>(key)` в клиентском компоненте.
2. Используйте возвращаемые методы; не импортируйте синглтон сервиса, если достаточно хука.
3. Провайдер не требуется.

```tsx
'use client';

import { useStorageCookie } from '@mosuk/ui/hooks/StorageCookie';

type Consent = { analytics: boolean };

export function CookieConsent() {
  const { value, create, update } = useStorageCookie<Consent>('consent');

  if (!value) {
    return (
      <button type='button' onClick={() => create({ analytics: true })}>
        Принять
      </button>
    );
  }

  return (
    <label>
      <input
        type='checkbox'
        checked={value.analytics}
        onChange={(e) => update({ analytics: e.target.checked })}
      />
      Аналитика
    </label>
  );
}
```

## Usage

Хук принимает строковый `key`, возвращает `value` и методы мутации. `update` мержит partial в существующий объект. `delete` удаляет cookie и сбрасывает `value` в `null`.

Опциональный `config` на `create` / `update` / `delete` — `secure`, `sameSite`, `expires`, `path`, `domain` (см. сервис).

## Examples

### Первичная запись

```tsx
'use client';

import { useStorageCookie } from '@mosuk/ui/hooks/StorageCookie';

export function SetLocale() {
  const { create } = useStorageCookie<{ locale: string }>('locale');

  return (
    <button type='button' onClick={() => create({ locale: 'ru' })}>
      RU
    </button>
  );
}
```

### Явное чтение

```tsx
'use client';

import { useStorageCookie } from '@mosuk/ui/hooks/StorageCookie';

export function RefreshBanner() {
  const { read, value } = useStorageCookie<{ dismissed: boolean }>('banner');

  return (
    <div>
      <button type='button' onClick={() => read()}>
        Обновить из cookie
      </button>
      {value?.dismissed ? 'Скрыто' : 'Видно'}
    </div>
  );
}
```

### Удаление с path

```tsx
'use client';

import { useStorageCookie } from '@mosuk/ui/hooks/StorageCookie';

export function LogoutCookie() {
  const { delete: remove } = useStorageCookie('session');

  return (
    <button type='button' onClick={() => remove({ path: '/' })}>
      Выйти
    </button>
  );
}
```

## Styling

Собственных CSS-файлов у хука нет.

## API

### `useStorageCookie<T>(key: string): UseStorageCookieProps<T>`

| Поле / метод | Тип | Описание |
| --- | --- | --- |
| `value` | `T \| null` | Текущее значение в state. |
| `create` | `(value: T, config?) => void` | Записывает cookie. |
| `read` | `() => T \| null` | Читает и синхронизирует state. |
| `update` | `(value: Partial<T>, config?) => void` | Мержит и пишет cookie. |
| `delete` | `(config?) => void` | Удаляет cookie. |

### `StorageCookieServiceConfig` (опционально)

| Поле | Тип |
| --- | --- |
| `secure` | `boolean` |
| `sameSite` | `'Lax' \| 'Strict' \| 'None'` |
| `expires` | `number` |
| `path` | `string` |
| `domain` | `string` |

## Accessibility

- UI вокруг cookie — обычные формы и кнопки с подписями; хук не рендерит разметку.
- Для баннеров согласия обеспечьте фокус и читаемый текст, не только автоматическую запись в cookie.

## Anti-patterns

### Плохо: хранить большие payload в cookie

```tsx
create({ items: hugeArray });
```

### Хорошо

Cookie для флагов и id; объёмы — в API / localStorage.

### Плохо: импорт сервиса в компоненте и дублировать логику хука

### Хорошо

`useStorageCookie(key)` единым источником state.

### Плохо: полагаться на мгновенную синхронизацию между вкладками

Опрос раз в 1 с — не realtime.

### Хорошо

Вызывать `read()` после внешних действий.