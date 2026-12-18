'use client';

import { AreaChartTooltipContentProps } from '@/components/AreaChart/components/tooltip-content/component.interface';
import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export function AreaChartTooltipContent(props: AreaChartTooltipContentProps) {
  return <ChartTooltip.Content {...props} />;
}
