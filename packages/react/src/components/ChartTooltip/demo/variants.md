```tsx
'use client';

import { ChartTooltip } from '@mosuk/ui/components/ChartTooltip';

export default function Variants() {
  return (
    <div className='flex flex-col gap-3'>
      <ChartTooltip variant='primary'>
        <ChartTooltip.Item>
          <ChartTooltip.Indicator color='var(--color-chart-1)' />
          <ChartTooltip.Label>Primary</ChartTooltip.Label>
          <ChartTooltip.Value>1</ChartTooltip.Value>
        </ChartTooltip.Item>
      </ChartTooltip>
      <ChartTooltip variant='secondary'>
        <ChartTooltip.Item>
          <ChartTooltip.Label>Secondary</ChartTooltip.Label>
          <ChartTooltip.Value>2</ChartTooltip.Value>
        </ChartTooltip.Item>
      </ChartTooltip>
    </div>
  );
}
```