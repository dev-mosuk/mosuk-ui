```tsx
'use client';

import { PieChart } from '@mosuk/ui/components/PieChart';
import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

const PLANES = [
  { plan: 'Free', seats: 120 },
  { plan: 'Pro', seats: 64 },
  { plan: 'Team', seats: 28 },
];

export default function WithLegend() {
  return (
    <div className='flex flex-col items-center gap-4'>
      <PieChart className='h-64 w-full max-w-sm'>
        <PieChart.Pie data={PLANES} dataKey='seats' nameKey='plan' outerRadius='75%' label>
          {PLANES.map((_, i) => (
            <PieChart.Cell key={i} fill={`var(--color-chart-${i + 1})`} />
          ))}
        </PieChart.Pie>
        <PieChart.Tooltip content={<PieChart.TooltipContent />} />
      </PieChart>
      <ChartLegend>
        {PLANES.map((row, i) => (
          <ChartLegend.Item key={row.plan}>
            <ChartLegend.Indicator tone={String((i % 5) + 1) as '1'} />
            <ChartLegend.Label>{row.plan}</ChartLegend.Label>
          </ChartLegend.Item>
        ))}
      </ChartLegend>
    </div>
  );
}
```