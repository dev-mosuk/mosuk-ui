```tsx
'use client';

import { BarChart } from '@mosuk/ui/components/BarChart';

const REGIONS = [
  { quarter: 'Q1', emea: 40, apac: 28, na: 52 },
  { quarter: 'Q2', emea: 45, apac: 32, na: 48 },
];

export default function StackedBars() {
  return (
    <BarChart data={REGIONS} className='h-64 w-full'>
      <BarChart.Grid vertical={false} />
      <BarChart.XAxis dataKey='quarter' />
      <BarChart.YAxis width={30} />
      <BarChart.Bar stackId='rev' dataKey='emea' fill='var(--color-chart-1)' />
      <BarChart.Bar stackId='rev' dataKey='apac' fill='var(--color-chart-2)' />
      <BarChart.Bar stackId='rev' dataKey='na' fill='var(--color-chart-4)' />
      <BarChart.Tooltip content={<BarChart.TooltipContent />} />
    </BarChart>
  );
}
```