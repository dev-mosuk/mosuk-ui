import { ChartLegendIndicator } from '@/components/ChartLegend/enums/component.enums';
import type { HTMLAttributes } from 'react';

export interface ChartLegendProps extends HTMLAttributes<HTMLDivElement> {
  indicator?: ChartLegendIndicator | `${ChartLegendIndicator}`;
}
