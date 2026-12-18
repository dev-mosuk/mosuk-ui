```tsx
'use client';

import { ComposedChart } from '@mosuk/ui/components/ComposedChart';

const TREND = [
  { m: 'Jan', base: 400, forecast: 420 },
  { m: 'Feb', base: 380, forecast: 410 },
  { m: 'Mar', base: 450, forecast: 460 },
];

export default function AreaWithLine() {
  return (
    <ComposedChart data={TREND} className='h-64 w-full'>
      <ComposedChart.XAxis dataKey='m' />
      <ComposedChart.YAxis width={30} />
      <ComposedChart.Area type='monotone' dataKey='base' fill='var(--color-chart-3)' stroke='var(--color-chart-3)' fillOpacity={0.2} />
      <ComposedChart.Line dataKey='forecast' stroke='var(--color-chart-1)' strokeDasharray='5 3' />
      <ComposedChart.Tooltip content={<ComposedChart.TooltipContent />} />
    </ComposedChart>
  );
}
```