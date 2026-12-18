import { ChartTooltipContextValue } from '@/components/ChartTooltip/contexts/context.interface';
import { createContext } from 'react';

export const ChartTooltipContext = createContext<ChartTooltipContextValue>({
  indicator: 'dot',
});
