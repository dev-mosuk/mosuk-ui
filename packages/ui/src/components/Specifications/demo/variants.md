```tsx
'use client';

import { Specifications } from '@mosuk/ui/components/Specifications';

export default function Scenario() {
  return (
    <Specifications>
      <Specifications.Item>
        <Specifications.Item.Term>Цвет</Specifications.Item.Term>
        <Specifications.Item.Separator />
        <Specifications.Item.Value>Чёрный</Specifications.Item.Value>
      </Specifications.Item>
    </Specifications>
  );
}
```
