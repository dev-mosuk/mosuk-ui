```tsx
'use client';

import { RadialChart } from '@mosuk/ui/components/RadialChart';

const PROGRESS = [{ name: 'Storage', value: 72, fill: 'var(--color-chart-2)' }];

export default function Example() {
  return (
    <RadialChart
      data={PROGRESS}
      innerRadius='70%'
      outerRadius='100%'
      startAngle={90}
      endAngle={-270}
      className='mx-auto h-48 w-48'
    >
      <RadialChart.Bar dataKey='value' background cornerRadius={8} />
      <RadialChart.Tooltip content={<RadialChart.TooltipContent isHeaderHidden />} />
    </RadialChart>
  );
}
```