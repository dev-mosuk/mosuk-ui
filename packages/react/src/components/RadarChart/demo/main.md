```tsx
'use client';

import { RadarChart } from '@mosuk/ui/components/RadarChart';

const SKILLS = [
  { skill: 'Speed', a: 78, b: 62 },
  { skill: 'Quality', a: 85, b: 80 },
  { skill: 'Support', a: 70, b: 88 },
  { skill: 'Price', a: 55, b: 72 },
];

export default function Example() {
  return (
    <RadarChart data={SKILLS} className='mx-auto h-80 w-full max-w-md'>
      <RadarChart.Grid />
      <RadarChart.AngleAxis dataKey='skill' />
      <RadarChart.Radar name='Team A' dataKey='a' stroke='var(--color-chart-1)' fill='var(--color-chart-1)' fillOpacity={0.2} />
      <RadarChart.Radar name='Team B' dataKey='b' stroke='var(--color-chart-3)' fill='var(--color-chart-3)' fillOpacity={0.15} />
      <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
    </RadarChart>
  );
}
```