import { ChartLegendIndicator } from '@/components/ChartLegend/enums/component.enums';

export interface ChartLegendContextValue {
  indicator: ChartLegendIndicator | `${ChartLegendIndicator}`;
}
