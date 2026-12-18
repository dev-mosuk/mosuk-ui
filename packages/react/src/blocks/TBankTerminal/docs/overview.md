# TBankTerminal

Import (block surface): `mosuk-ui/blocks/TBankTerminal`

```tsx
import { TBankTerminal } from 'mosuk-ui/blocks/TBankTerminal';
```

Preferred runtime provider path: `mosuk-ui/providers/Tbank` (`TBankProvider`).

This block re-exports the provider for docs/MCP discovery under Blocks.

## Usage

```tsx
'use client';

import { TBankTerminal } from 'mosuk-ui/blocks/TBankTerminal';

export default function Example({ children }: { children: React.ReactNode }) {
  return <TBankTerminal>{children}</TBankTerminal>;
}
```

## Notes

- Configure terminal credentials / SDK via provider props (see `providers/Tbank` docs).
- Legacy docs URL: `/blocks/tbank-terminal` → `/blocks/TBankTerminal`.
