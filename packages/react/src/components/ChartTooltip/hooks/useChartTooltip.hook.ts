import { ChartTooltipContext } from '@/components/ChartTooltip/contexts/ChartTooltip.context';
import { useContext } from 'react';

export function useChartTooltip() {
  return useContext(ChartTooltipContext);
}