```tsx
'use client';

import { ChartLegend } from '@mosuk/ui/components/ChartLegend';

export default function EnumsLegend() {
  return (
    <ChartLegend indicator={ChartLegend.ENUMS.Indicator.Line}>
      <ChartLegend.Item>
        <ChartLegend.Indicator tone={ChartLegend.ENUMS.Tone.Chart5} />
        <ChartLegend.Label>Серия A</ChartLegend.Label>
      </ChartLegend.Item>
    </ChartLegend>
  );
}
```