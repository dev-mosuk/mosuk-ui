```tsx
'use client';

import { AreaChart } from '@mosuk/ui/components/AreaChart';

const REVENUE_BY_MONTH = [
  { month: 'Jan', value: 28 },
  { month: 'Feb', value: 32 },
  { month: 'Mar', value: 41 },
  { month: 'Apr', value: 36 },
  { month: 'May', value: 48 },
  { month: 'Jun', value: 52 },
];

export default function Example() {
  return (
    <AreaChart data={REVENUE_BY_MONTH} className='h-64 w-full'>
      <AreaChart.Grid vertical={false} />
      <AreaChart.XAxis dataKey='month' />
      <AreaChart.YAxis width={30} />
      <AreaChart.Area
        type='monotone'
        dataKey='value'
        stroke='var(--color-chart-2)'
        fill='var(--color-chart-2)'
        fillOpacity={0.25}
      />
      <AreaChart.Tooltip content={<AreaChart.TooltipContent />} />
    </AreaChart>
  );
}
```