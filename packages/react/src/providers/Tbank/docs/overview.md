# TBankProvider

Import: `@mosuk/ui/providers/Tbank`

Legacy (deprecated): `@mosuk/ui/providers/tbank` — тот же API, предпочитайте PascalCase-путь.

Блок-алиас для документации терминала: `@mosuk/ui/blocks/TBankTerminal` реэкспортирует этот провайдер.

```tsx
import { TBankProvider } from '@mosuk/ui/providers/Tbank';
import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';
```

## Когда использовать

- Страница оплаты через T-Bank Integration JS (`integrationjs.tbank.ru`).
- Нужны `integration`, `isLoading`, `error` после загрузки `window.PaymentIntegration`.
- Оборачиваете дерево с виджетами оплаты.

## Как подключить

1. Оберните клиентское дерево в `TBankProvider` (или `TBankTerminal` из blocks).
2. Дождитесь `isLoading === false` и `integration` перед инициализацией платёжных UI.
3. Не импортируйте `TBankContext` — контекст внутренний; публичного хука нет.

```tsx
'use client';

import { TBankProvider } from '@mosuk/ui/providers/Tbank';

export function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <TBankProvider>{children}</TBankProvider>;
}
```

## Usage

Провайдер инжектирует script T-Bank (если ещё нет), ретраи до 3 раз с паузой 5 с, затем кладёт `window.PaymentIntegration` в контекст.

## Examples

### Через block-алиас

```tsx
'use client';

import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';

export function PaymentPage({ children }: { children: React.ReactNode }) {
  return <TBankTerminal>{children}</TBankTerminal>;
}
```

### Skeleton пока грузится integration

```tsx
'use client';

import { TBankProvider } from '@mosuk/ui/providers/Tbank';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export function PayWithSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <TBankProvider>
      <Skeleton className='mb-4 h-10 w-full' />
      {children}
    </TBankProvider>
  );
}
```

### Обработка ошибки

```tsx
'use client';

import { TBankProvider } from '@mosuk/ui/providers/Tbank';

export function PayShell({ children }: { children: React.ReactNode }) {
  return (
    <TBankProvider>
      <PaymentErrorBoundary />
      {children}
    </TBankProvider>
  );
}

function PaymentErrorBoundary() {
  // показывайте fallback, если интеграция не поднялась (по таймауту в UI)
  return null;
}
```

## Styling

Собственных CSS-файлов у провайдера нет.

## API

### `TBankProvider` / `TBankTerminal`

| Prop | Тип | Описание |
| --- | --- | --- |
| `children` | `ReactNode` | Дерево с платёжным UI. |

### Контекст `TBankContextProps` (internal)

| Поле | Тип |
| --- | --- |
| `integration` | `any \| null` |
| `isLoading` | `boolean` |
| `error` | `string \| null` |

## Accessibility

- Сообщайте пользователю состояние загрузки и ошибки текстом, не только спиннером.
- Фокус не должен уходить в недоступные iframe без предупреждения.

## Anti-patterns

### Плохо: импорт `TBankContext` из глубоких путей

### Хорошо

Публичный `TBankProvider` / block alias.

### Плохо: вызывать PaymentIntegration до `isLoading` false

### Хорошо

Ждать готовности integration из контекста через ваш checkout-компонент.

### Плохо: второй script integration.js вручную

Провайдер сам дедуплицирует.