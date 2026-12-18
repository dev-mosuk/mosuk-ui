```tsx
'use client';

import { RadialChart } from '@mosuk/ui/components/RadialChart';

const GAUGE = [{ label: 'CPU', usage: 64 }];

export default function Gauge() {
  return (
    <RadialChart
      data={GAUGE}
      innerRadius='72%'
      outerRadius='100%'
      startAngle={180}
      endAngle={0}
      barSize={12}
      className='h-40 w-64'
    >
      <RadialChart.AngleAxis type='number' domain={[0, 100]} tick={false} />
      <RadialChart.Bar dataKey='usage' fill='var(--color-chart-1)' background cornerRadius={6} />
    </RadialChart>
  );
}
```