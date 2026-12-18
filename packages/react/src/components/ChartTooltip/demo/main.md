```tsx
'use client';

import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

export default function Example() {
  return (
    <ChartTooltip>
      <ChartTooltip.Header>March</ChartTooltip.Header>
      <ChartTooltip.Item>
        <ChartTooltip.Indicator color='var(--color-chart-2)' />
        <ChartTooltip.Label>Revenue</ChartTooltip.Label>
        <ChartTooltip.Value>$12.4k</ChartTooltip.Value>
      </ChartTooltip.Item>
    </ChartTooltip>
  );
}
```