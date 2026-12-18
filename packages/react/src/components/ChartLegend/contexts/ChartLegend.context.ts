import { CHART_LEGEND_DEFAULT_INDICATOR } from '@/components/ChartLegend/constants/ChartLegend.constant';
import { ChartLegendIndicator } from '@/components/ChartLegend/enums/ChartLegend.enums';
import { createContext } from 'react';

export interface ChartLegendContextValue {
  indicator: ChartLegendIndicator | `${ChartLegendIndicator}`;
}

export const ChartLegendContext = createContext<ChartLegendContextValue>({
  indicator: CHART_LEGEND_DEFAULT_INDICATOR,
});
