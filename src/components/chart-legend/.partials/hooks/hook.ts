import { ChartLegendContext } from '@/components/chart-legend/.partials/contexts/context';
import { useContext } from 'react';

export function useChartLegend() {
  return useContext(ChartLegendContext);
}
