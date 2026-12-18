# TBankTerminal

Import: `@mosuk/ui/blocks/TBankTerminal`

```tsx
import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';
```

Эквивалент `TBankProvider` из `@mosuk/ui/providers/Tbank` — публичное имя block для документации и страниц оплаты.

## Когда использовать

- Раздел checkout с T-Bank Payment Integration.
- Нужна загрузка `integration.js` и контекст `PaymentIntegration` для дочерних виджетов.
- В документации и демо удобнее импорт из `blocks/`, чем из `providers/`.

## Anatomy

```tsx
<TBankTerminal>
  {/* платёжные компоненты продукта после готовности integration */}
</TBankTerminal>
```

Слотов compound нет — один host-провайдер.

## Usage

Оборачивает `children`, загружает скрипт T-Bank, предоставляет внутренний контекст (`integration`, `isLoading`, `error`). Публичного хука kit нет.

```tsx
'use client';

import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';

export default function Checkout({ children }: { children: React.ReactNode }) {
  return <TBankTerminal>{children}</TBankTerminal>;
}
```

## Examples

### Страница оплаты

```tsx
'use client';

import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';

export function PayPage() {
  return (
    <TBankTerminal>
      <h1>Оплата заказа</h1>
      {/* ваш UI инициализации терминала */}
    </TBankTerminal>
  );
}
```

### Вложенный layout

```tsx
'use client';

import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';

export function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <TBankTerminal>
      <div className='mx-auto max-w-lg'>{children}</div>
    </TBankTerminal>
  );
}
```

### Алиас провайдера

```tsx
import { TBankProvider } from '@mosuk/ui/providers/Tbank';
import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';

// TBankTerminal === TBankProvider по поведению
```

## Styling

**Props:** только `children`.

**data-\* / CSS:** у block своих переменных нет; стилизуйте дочерний checkout UI.

## API

### `TBankTerminal`

| Prop | Тип | Описание |
| --- | --- | --- |
| `children` | `ReactNode` | Дерево с платёжным UI. |

Внутренний контекст (не импортировать): `integration`, `isLoading`, `error`.

## Accessibility

- Показывайте текстовый статус загрузки и ошибки интеграции.
- Кнопки оплаты — с понятными подписями, не только логотип банка.

## Anti-patterns

### Плохо: дублировать script T-Bank на странице

### Хорошо

Один `TBankTerminal` на дерево checkout.

### Плохо: импорт `TBankContext` из внутренних путей

### Хорошо

Публичный block/provider и ваш продуктовый слой.

### Плохо: `TBankTerminal` на серверном компоненте без `'use client'`

Скрипт и window только на клиенте.

### Хорошо

`'use client'` на странице/layout.

## Соседи

| Модуль | Связь |
| --- | --- |
| `@mosuk/ui/providers/Tbank` | Тот же `TBankProvider`, другое имя импорта. |
| Checkout UI продукта | Инициализация виджетов после `integration` в контексте. |

## Поведение загрузки

Провайдер подключает `https://integrationjs.tbank.ru/integration.js`, до трёх повторов с интервалом 5 с. Поля контекста: `isLoading`, `error`, `integration`. Показывайте пользователю текст ошибки из `error`, не только пустой экран.

## Безопасность

Не логируйте платёжные токены в консоль. Скрипт загружается только с домена T-Bank — не подменяйте `src` script.

## Чеклист интеграции

1. Client layout с `TBankTerminal` или `TBankProvider`.
2. UI ошибки, если `error` не null после ретраев.
3. Skeleton или disabled state, пока `isLoading`.
4. Вызов API `PaymentIntegration` только из вашего checkout-кода после готовности.
5. Один провайдер на flow оплаты — без дублирования script.

Документация агента: `get_component_docs` kind `blocks` slug `t-bank-terminal`.

Провайдер: `get_component_docs` kind `providers` slug `tbank`.