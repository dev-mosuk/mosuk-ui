import { ChartTooltipContext } from '@/components/chart-tooltip/.partials/contexts/context';
import { useContext } from 'react';

export function useChartTooltip() {
  return useContext(ChartTooltipContext);
}
