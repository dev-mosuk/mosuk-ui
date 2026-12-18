'use client';

import { ComposedChartTooltipContentProps } from '@/components/ComposedChart/components/tooltip-content/component.interface';
import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export function ComposedChartTooltipContent(props: ComposedChartTooltipContentProps) {
  return <ChartTooltip.Content {...props} />;
}
