```tsx
'use client';

import { Image } from '@mosuk/ui/components/Image';

export default function Scenario() {
  return (
    <Image size={40} variant="secondary">
      <Image.View src="/static/logo/icon-512x512.png" alt="Превью" />
      <Image.Fallback>—</Image.Fallback>
    </Image>
  );
}
```
