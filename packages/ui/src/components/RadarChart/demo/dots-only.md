```tsx
'use client';

import { RadarChart } from '@mosuk/ui/components/RadarChart';

const POINTS = [{ axis: 'A', v: 40 }, { axis: 'B', v: 70 }, { axis: 'C', v: 55 }];

export default function DotsOnly() {
  return (
    <RadarChart data={POINTS} className='h-72 w-full max-w-sm'>
      <RadarChart.AngleAxis dataKey='axis' />
      <RadarChart.Radar dataKey='v' stroke='var(--color-chart-2)' fill='transparent' dot />
    </RadarChart>
  );
}
```