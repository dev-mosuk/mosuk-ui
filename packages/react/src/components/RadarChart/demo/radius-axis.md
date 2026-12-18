```tsx
'use client';

import { RadarChart } from '@mosuk/ui/components/RadarChart';

const METRICS = [
  { k: 'SEO', score: 82 },
  { k: 'Perf', score: 74 },
  { k: 'A11y', score: 90 },
];

export default function WithRadiusAxis() {
  return (
    <RadarChart data={METRICS} className='h-80 w-full max-w-md'>
      <RadarChart.Grid />
      <RadarChart.AngleAxis dataKey='k' />
      <RadarChart.RadiusAxis angle={30} domain={[0, 100]} />
      <RadarChart.Radar dataKey='score' stroke='var(--color-chart-4)' fill='var(--color-chart-4)' fillOpacity={0.25} />
      <RadarChart.Tooltip content={<RadarChart.TooltipContent />} />
    </RadarChart>
  );
}
```