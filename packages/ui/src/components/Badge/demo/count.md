```tsx
'use client';

import { Badge } from '@mosuk/ui/components/Badge';

export default function Scenario() {
  return (
    <Badge className="relative inline-flex rounded-lg bg-zinc-100 px-3 py-2">
      Inbox
      <Badge.Dot />
    </Badge>
  );
}
```
