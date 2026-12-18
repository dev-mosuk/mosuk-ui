```tsx
'use client';

import { LineChart } from '@mosuk/ui/components/LineChart';

const LATENCY_MS = [
  { hour: '00', p95: 42 },
  { hour: '04', p95: 38 },
  { hour: '08', p95: 55 },
  { hour: '12', p95: 61 },
  { hour: '16', p95: 48 },
  { hour: '20', p95: 44 },
];

export default function Example() {
  return (
    <LineChart data={LATENCY_MS} className='h-64 w-full'>
      <LineChart.Grid vertical={false} />
      <LineChart.XAxis dataKey='hour' />
      <LineChart.YAxis width={30} />
      <LineChart.Line type='monotone' dataKey='p95' stroke='var(--color-chart-1)' strokeWidth={2} dot={false} />
      <LineChart.Tooltip content={<LineChart.TooltipContent />} />
    </LineChart>
  );
}
```