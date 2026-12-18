```tsx
'use client';

import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

const payload = [
  { name: 'Mobile', value: 420, color: 'var(--color-chart-1)' },
  { name: 'Desktop', value: 680, color: 'var(--color-chart-3)' },
];

export default function AutoContent() {
  return (
    <ChartTooltip.Content active label='2025-Q1' payload={payload} indicator='line' valueFormatter={(v) => `${v} users`} />
  );
}
```