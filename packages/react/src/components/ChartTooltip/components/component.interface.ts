import { ChartTooltipIndicator } from '@/components/ChartTooltip/contexts/context.interface';
import { TooltipVariant } from '@/components/Tooltip/enums/component.enums';
import type { HTMLAttributes } from 'react';

export interface ChartTooltipProps extends HTMLAttributes<HTMLDivElement> {
  isActive?: boolean;
  indicator?: ChartTooltipIndicator;
  variant?: TooltipVariant | `${TooltipVariant}`;
}
