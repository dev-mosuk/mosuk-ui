```tsx
'use client';

import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function Example() {
  return (
    <ChartLegend indicator='dot'>
      <ChartLegend.Item>
        <ChartLegend.Indicator tone='1' />
        <ChartLegend.Label>Выручка</ChartLegend.Label>
      </ChartLegend.Item>
      <ChartLegend.Item>
        <ChartLegend.Indicator tone='2' />
        <ChartLegend.Label>Маржа</ChartLegend.Label>
      </ChartLegend.Item>
      <ChartLegend.Item>
        <ChartLegend.Indicator tone='4' />
        <ChartLegend.Label>Расходы</ChartLegend.Label>
      </ChartLegend.Item>
    </ChartLegend>
  );
}
```