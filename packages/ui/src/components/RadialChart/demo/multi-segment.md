```tsx
'use client';

import { RadialChart } from '@mosuk/ui/components/RadialChart';

const STEPS = [
  { step: '1', value: 25, fill: 'var(--color-chart-1)' },
  { step: '2', value: 25, fill: 'var(--color-chart-2)' },
  { step: '3', value: 25, fill: 'var(--color-chart-3)' },
  { step: '4', value: 25, fill: 'var(--color-chart-4)' },
];

export default function MultiSegment() {
  return (
    <RadialChart data={STEPS} innerRadius='55%' outerRadius='95%' className='h-56 w-56'>
      <RadialChart.Bar dataKey='value' background cornerRadius={4}>
        {STEPS.map((row) => (
          <RadialChart.Cell key={row.step} fill={row.fill} />
        ))}
      </RadialChart.Bar>
    </RadialChart>
  );
}
```