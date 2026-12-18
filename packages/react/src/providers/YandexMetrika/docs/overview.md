# YandexMetrikaProvider

Import: `@mosuk/ui/providers/YandexMetrika`

Legacy (deprecated): `@mosuk/ui/providers/yandex-metrika` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';
```

## Когда использовать

- Нужна инициализация счётчика Яндекс.Метрики на клиенте.
- Дочерние компоненты или утилиты вызывают `ym` через контекст провайдера.
- Требуется единый `id` и опциональные `settings`.

## Как подключить

1. Смонтируйте провайдер в клиентском layout с `id` счётчика.
2. Передайте `settings` по документации Метрики при необходимости.
3. Не импортируйте внутренний контекст — читайте через потребителей kit (если добавлены) или соблюдайте публичный контракт провайдера.

```tsx
'use client';

import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';

export function AnalyticsShell({ children }: { children: React.ReactNode }) {
  return (
    <YandexMetrikaProvider id={process.env.NEXT_PUBLIC_YM_ID!}>
      {children}
    </YandexMetrikaProvider>
  );
}
```

## Usage

Провайдер загружает скрипт метрики, предоставляет в контексте функцию `ym`, `id`, флаг `isLoading`. Дети рендерятся всегда; аналитика не блокирует UI.

## Examples

### Базовый счётчик

```tsx
'use client';

import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';

export function RootProviders({ children }: { children: React.ReactNode }) {
  const ymId = process.env.NEXT_PUBLIC_YM_ID;

  if (!ymId) return children;

  return <YandexMetrikaProvider id={ymId}>{children}</YandexMetrikaProvider>;
}
```

### С настройками

```tsx
'use client';

import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';

export function MetrikaWithWebvisor({ children }: { children: React.ReactNode }) {
  return (
    <YandexMetrikaProvider
      id='12345678'
      settings={{
        clickmap: true,
        trackLinks: true,
        accurateTrackBounce: true,
        webvisor: true,
      }}
    >
      {children}
    </YandexMetrikaProvider>
  );
}
```

## Styling

Собственных CSS-файлов у провайдера нет.

## API

### `YandexMetrikaProvider`

| Prop | Тип | Описание |
| --- | --- | --- |
| `id` | `string` | Номер счётчика. |
| `settings` | `any` | Объект инициализации `ym(id, 'init', settings)`. |
| `children` | `ReactNode` | Приложение. |

### Контекст `YandexMetrikaContextProps`

| Поле | Тип |
| --- | --- |
| `ym` | `((...args: any[]) => void) \| null` |
| `id` | `string \| null` |
| `isLoading` | `boolean` |

Публичного хука в пакете может не быть — не импортируйте context напрямую в приложении.

## Accessibility

Провайдер не рендерит видимый UI. Соблюдайте политику cookies/согласия до включения трекинга.

## Anti-patterns

### Плохо: несколько провайдеров с разными id на одной странице без причины

### Хорошо

Один счётчик на приложение.

### Плохо: блокировать рендер children до `ym`

Провайдер kit не должен ломать SSR/гидратацию.

### Хорошо

Рендерить children параллельно загрузке скрипта.

### Плохо: дублировать тег script Метрики вручную и провайдер

### Хорошо

Только `YandexMetrikaProvider`.