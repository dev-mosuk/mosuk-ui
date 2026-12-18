import { ChartTooltipContext } from '@/components/ChartTooltip/contexts/context';
import { useContext } from 'react';

export function useChartTooltip() {
  return useContext(ChartTooltipContext);
}
