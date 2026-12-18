```tsx
'use client';

import { ComposedChart } from '@mosuk/ui/components/ComposedChart';

const MIXED = [
  { day: 'Mon', orders: 120, revenue: 2400, target: 2600 },
  { day: 'Tue', orders: 98, revenue: 2100, target: 2600 },
  { day: 'Wed', orders: 140, revenue: 2800, target: 2600 },
];

export default function Example() {
  return (
    <ComposedChart data={MIXED} className='h-64 w-full'>
      <ComposedChart.Grid vertical={false} />
      <ComposedChart.XAxis dataKey='day' />
      <ComposedChart.YAxis yAxisId='left' width={30} />
      <ComposedChart.YAxis yAxisId='right' orientation='right' width={36} />
      <ComposedChart.Bar yAxisId='left' dataKey='orders' fill='var(--color-chart-2)' barSize={20} />
      <ComposedChart.Line yAxisId='right' type='monotone' dataKey='revenue' stroke='var(--color-chart-1)' strokeWidth={2} />
      <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
    </ComposedChart>
  );
}
```