```tsx
'use client';

import { AreaChart } from '@mosuk/ui/components/AreaChart';

const KPI = [
  { i: 1, v: 12 },
  { i: 2, v: 18 },
  { i: 3, v: 15 },
  { i: 4, v: 22 },
  { i: 5, v: 28 },
];

export default function Sparkline() {
  return (
    <AreaChart data={KPI} className='h-12 w-full' margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
      <AreaChart.XAxis dataKey='i' isHidden />
      <AreaChart.YAxis isHidden />
      <AreaChart.Area type='monotone' dataKey='v' stroke='var(--color-chart-2)' fill='var(--color-chart-2)' fillOpacity={0.3} dot={false} />
    </AreaChart>
  );
}
```