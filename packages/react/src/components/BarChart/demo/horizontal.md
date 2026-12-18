```tsx
'use client';

import { BarChart } from '@mosuk/ui/components/BarChart';

const TOP_PAGES = [
  { page: '/pricing', views: 1240 },
  { page: '/docs', views: 980 },
  { page: '/blog', views: 760 },
];

export default function HorizontalBars() {
  return (
    <BarChart data={TOP_PAGES} layout='vertical' className='h-56 w-full'>
      <BarChart.Grid horizontal={false} />
      <BarChart.XAxis type='number' />
      <BarChart.YAxis type='category' dataKey='page' width={80} />
      <BarChart.Bar dataKey='views' fill='var(--color-chart-3)' radius={[0, 4, 4, 0]} />
      <BarChart.Tooltip content={<BarChart.TooltipContent />} />
    </BarChart>
  );
}
```