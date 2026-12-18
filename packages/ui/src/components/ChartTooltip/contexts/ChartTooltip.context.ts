import { createContext } from 'react';

export type ChartTooltipIndicator = 'dot' | 'line';

export type ChartTooltipContextValue = {
  indicator: ChartTooltipIndicator;
};

export const ChartTooltipContext = createContext<ChartTooltipContextValue>({
  indicator: 'dot',
});