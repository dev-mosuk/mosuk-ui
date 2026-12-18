```tsx
'use client';

import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';

export default function Example() {
  return (
    <ProgressCircle isLoading size={12} aria-label='Загрузка'>
      <ProgressCircle.Indicator />
    </ProgressCircle>
  );
}
```