'use client';

import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export type BarChartTooltipContentProps = ChartTooltip.Content.Props;

export function BarChartTooltipContent(props: BarChartTooltipContentProps) {
  return <ChartTooltip.Content {...props} />;
}
