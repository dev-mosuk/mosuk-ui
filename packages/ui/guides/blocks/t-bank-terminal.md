# TBankTerminal — agent guide (block)

## Назначение

Публичная block-точка для T-Bank: реэкспорт `TBankProvider` для docs/MCP. Runtime — `@mosuk/ui/providers/Tbank`.

## Import

```ts
import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';
```

Дока: `dist/docs/blocks/TBankTerminal.md`.

## Анатомия

```tsx
import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';

<TBankTerminal>{children}</TBankTerminal>
```

## Как собрать (агент)

1. В приложении предпочитайте `TBankProvider` из `providers/Tbank` (явная семантика).
2. Block slug — для каталога и discovery; props идентичны provider docs.
3. Настройка terminal/SDK — см. `providers/tbank.md`.

## Встроенные стили / children

Children — платёжный flow UI; не задавайте vendor CSS vars на page wrapper.

## Пример

```tsx
'use client';

import { TBankTerminal } from '@mosuk/ui/blocks/TBankTerminal';

export function Checkout({ children }: { children: React.ReactNode }) {
  return <TBankTerminal>{children}</TBankTerminal>;
}
```

## Anti-patterns

- Думать, что block добавляет отдельный UI shell без children
- Дублировать Provider + Terminal block одновременно
- Legacy URL `/blocks/tbank-terminal` в новых ссылках

## Соседи

- `providers/tbank`