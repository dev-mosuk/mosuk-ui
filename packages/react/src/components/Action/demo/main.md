```tsx
'use client';

import { Action } from '@mosuk/ui/components/Action';

export default function Example() {
  return (
    <Action
      press="scale"
      className="button-8 px-3 action-fill-gray-100 cursor-pointer"
      onClick={() => undefined}
    >
      Открыть карточку
    </Action>
  );
}
```