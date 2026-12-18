```tsx
'use client';

import { BarChart } from '@mosuk/ui/components/BarChart';

const SALES_BY_MONTH = [
  { month: 'Jan', sales: 186 },
  { month: 'Feb', sales: 205 },
  { month: 'Mar', sales: 237 },
  { month: 'Apr', sales: 198 },
  { month: 'May', sales: 254 },
  { month: 'Jun', sales: 271 },
];

export default function Example() {
  return (
    <BarChart data={SALES_BY_MONTH} className='h-64 w-full'>
      <BarChart.Grid vertical={false} />
      <BarChart.XAxis dataKey='month' />
      <BarChart.YAxis width={30} />
      <BarChart.Bar dataKey='sales' fill='var(--color-chart-1)' radius={[4, 4, 0, 0]} />
      <BarChart.Tooltip content={<BarChart.TooltipContent />} />
    </BarChart>
  );
}
```