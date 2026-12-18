import { ChartLegendContext } from '@/components/ChartLegend/contexts/ChartLegend.context';
import { useContext } from 'react';

export function useChartLegend() {
  return useContext(ChartLegendContext);
}
