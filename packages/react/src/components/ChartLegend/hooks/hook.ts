import { ChartLegendContext } from '@/components/ChartLegend/contexts/context';
import { useContext } from 'react';

export function useChartLegend() {
  return useContext(ChartLegendContext);
}
