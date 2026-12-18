```tsx
'use client';

import { LineChart } from '@mosuk/ui/components/LineChart';

const CPU_MEM = [
  { t: '1', cpu: 32, mem: 48 },
  { t: '2', cpu: 40, mem: 52 },
  { t: '3', cpu: 36, mem: 50 },
];

export default function DualLine() {
  return (
    <LineChart data={CPU_MEM} className='h-64 w-full'>
      <LineChart.Grid vertical={false} />
      <LineChart.XAxis dataKey='t' />
      <LineChart.YAxis width={30} />
      <LineChart.Line dataKey='cpu' stroke='var(--color-chart-2)' strokeWidth={2} />
      <LineChart.Line dataKey='mem' stroke='var(--color-chart-4)' strokeWidth={2} strokeDasharray='4 4' />
      <LineChart.Tooltip content={<LineChart.TooltipContent />} />
    </LineChart>
  );
}
```