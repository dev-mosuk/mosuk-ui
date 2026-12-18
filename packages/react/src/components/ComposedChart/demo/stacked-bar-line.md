```tsx
'use client';

import { ComposedChart } from '@mosuk/ui/components/ComposedChart';

const STACK_LINE = [
  { q: 'Q1', a: 30, b: 20, rate: 72 },
  { q: 'Q2', a: 35, b: 22, rate: 78 },
];

export default function StackedBarLine() {
  return (
    <ComposedChart data={STACK_LINE} className='h-64 w-full'>
      <ComposedChart.Grid vertical={false} />
      <ComposedChart.XAxis dataKey='q' />
      <ComposedChart.YAxis width={30} />
      <ComposedChart.Bar stackId='s' dataKey='a' fill='var(--color-chart-1)' />
      <ComposedChart.Bar stackId='s' dataKey='b' fill='var(--color-chart-4)' />
      <ComposedChart.Line dataKey='rate' stroke='var(--color-chart-2)' strokeWidth={2} />
      <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
    </ComposedChart>
  );
}
```