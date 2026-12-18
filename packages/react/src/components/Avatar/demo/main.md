```tsx
'use client';

import { Avatar } from '@mosuk/ui/components/Avatar';

export default function Example() {
  return (
    <Avatar size={10}>
      <Avatar.View src="/static/logo/icon-512x512.png" alt="Пользователь" />
      <Avatar.Fallback>МК</Avatar.Fallback>
    </Avatar>
  );
}
```
