import { CHART_LEGEND_DEFAULT_INDICATOR } from '@/components/ChartLegend/constants/component.constants';
import { ChartLegendContextValue } from '@/components/ChartLegend/contexts/context.interface';
import { createContext } from 'react';

export const ChartLegendContext = createContext<ChartLegendContextValue>({
  indicator: CHART_LEGEND_DEFAULT_INDICATOR,
});
