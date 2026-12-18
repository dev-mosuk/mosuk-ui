```tsx
'use client';

import { AreaChart } from '@mosuk/ui/components/AreaChart';

const STACK = [
  { month: 'Jan', organic: 22, paid: 18 },
  { month: 'Feb', organic: 28, paid: 15 },
  { month: 'Mar', organic: 31, paid: 20 },
];

export default function StackedArea() {
  return (
    <AreaChart data={STACK} className='h-64 w-full'>
      <AreaChart.Grid vertical={false} />
      <AreaChart.XAxis dataKey='month' />
      <AreaChart.YAxis width={30} />
      <AreaChart.Area stackId='traffic' dataKey='organic' fill='var(--color-chart-1)' stroke='var(--color-chart-1)' />
      <AreaChart.Area stackId='traffic' dataKey='paid' fill='var(--color-chart-4)' stroke='var(--color-chart-4)' />
      <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
    </AreaChart>
  );
}
```