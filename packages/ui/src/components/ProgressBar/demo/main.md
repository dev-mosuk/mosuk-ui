```tsx
'use client';

import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

export default function Example() {
  return (
    <ProgressBar value={65} aria-label='Загрузка'>
      <ProgressBar.Indicator />
    </ProgressBar>
  );
}
```