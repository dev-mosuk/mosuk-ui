# Tbank — agent guide (provider)

## Назначение

Интеграция T-Bank SDK: terminal / оплата, обёртка для дочернего UI.

## Import

```ts
import { TBankProvider } from '@mosuk/ui/providers/Tbank';
```

Дока: `dist/docs/providers/Tbank.md`. Block surface: `@mosuk/ui/blocks/TBankTerminal`.

## Анатомия

```tsx
import { TBankProvider } from '@mosuk/ui/providers/Tbank';

<TBankProvider terminalKey="…" /* см. API */>
  {children}
</TBankProvider>
```

## Как собрать (агент)

1. Credentials и env — только server/public props по docs, без секретов в client bundle.
2. Для docs/MCP discovery допустим import `TBankTerminal` block (реэкспорт provider).
3. Дочерний платёжный UI — внутри Provider, не параллельный script tag без lifecycle kit.

## Встроенные стили / children

SDK iframe/container стилизует vendor + kit shell; не задавайте `--tbank-*` на layout root.

## Пример

```tsx
'use client';

import { TBankProvider } from '@mosuk/ui/providers/Tbank';

export function PayPage({ children }: { children: React.ReactNode }) {
  return <TBankProvider>{children}</TBankProvider>;
}
```

## Anti-patterns

- Вызов SDK без Provider
- Хранение ключей в demo markdown / git
- Копирование provider в `src/` приложения

## Соседи

- `blocks/t-bank-terminal`