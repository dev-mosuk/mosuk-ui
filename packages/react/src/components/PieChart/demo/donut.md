```tsx
'use client';

import { PieChart } from '@mosuk/ui/components/PieChart';

const SHARE = [
  { label: 'Done', value: 68 },
  { label: 'Left', value: 32 },
];

export default function Donut() {
  return (
    <PieChart className='mx-auto h-72 w-full max-w-xs'>
      <PieChart.Pie data={SHARE} dataKey='value' innerRadius='60%' outerRadius='85%' paddingAngle={2}>
        <PieChart.Cell fill='var(--color-chart-2)' />
        <PieChart.Cell fill='var(--color-zinc-200)' />
      </PieChart.Pie>
      <PieChart.Label position='center' value='68%' />
      <PieChart.Tooltip content={<PieChart.TooltipContent isHeaderHidden />} />
    </PieChart>
  );
}
```