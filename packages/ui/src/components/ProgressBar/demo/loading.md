```tsx
'use client';

import { ProgressBar } from '@mosuk/ui/components/ProgressBar';

export default function Example() {
  return (
    <ProgressBar isLoading aria-label='Подождите'>
      <ProgressBar.Indicator />
    </ProgressBar>
  );
}
```