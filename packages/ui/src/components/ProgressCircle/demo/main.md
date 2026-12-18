```tsx
'use client';

import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';

export default function Example() {
  return (
    <ProgressCircle value={65} size={14} aria-label='Прогресс'>
      <ProgressCircle.Indicator />
    </ProgressCircle>
  );
}
```