```tsx
'use client';

import { PieChart } from '@mosuk/ui/components/PieChart';

const CHANNEL_MIX = [
  { name: 'Organic', value: 45 },
  { name: 'Paid', value: 30 },
  { name: 'Referral', value: 25 },
];

const COLORS = ['var(--color-chart-1)', 'var(--color-chart-2)', 'var(--color-chart-4)'];

export default function Example() {
  return (
    <PieChart className='mx-auto h-72 w-full max-w-sm'>
      <PieChart.Pie data={CHANNEL_MIX} dataKey='value' nameKey='name' cx='50%' cy='50%' outerRadius='80%'>
        {CHANNEL_MIX.map((_, index) => (
          <PieChart.Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </PieChart.Pie>
      <PieChart.Tooltip content={<PieChart.TooltipContent />} />
    </PieChart>
  );
}
```