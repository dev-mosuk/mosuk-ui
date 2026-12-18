```tsx
'use client';

import { LineChart } from '@mosuk/ui/components/LineChart';

const PLAN_FACT = [
  { w: 'W1', plan: 100, fact: 92 },
  { w: 'W2', plan: 110, fact: 108 },
];

export default function PlanVsFact() {
  return (
    <LineChart data={PLAN_FACT} className='h-64 w-full'>
      <LineChart.XAxis dataKey='w' />
      <LineChart.YAxis width={30} />
      <LineChart.Line dataKey='plan' stroke='var(--color-chart-3)' strokeDasharray='6 4' />
      <LineChart.Line dataKey='fact' stroke='var(--color-chart-1)' strokeWidth={2} />
      <LineChart.Tooltip content={<LineChart.TooltipContent />} />
    </LineChart>
  );
}
```