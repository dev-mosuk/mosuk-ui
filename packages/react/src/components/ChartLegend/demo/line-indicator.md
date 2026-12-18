```tsx
'use client';

import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function LineLegend() {
  return (
    <ChartLegend indicator='line'>
      <ChartLegend.Item>
        <ChartLegend.Indicator tone='2' />
        <ChartLegend.Label>P95 latency</ChartLegend.Label>
      </ChartLegend.Item>
      <ChartLegend.Item>
        <ChartLegend.Indicator tone='3' />
        <ChartLegend.Label>Target</ChartLegend.Label>
      </ChartLegend.Item>
    </ChartLegend>
  );
}
```