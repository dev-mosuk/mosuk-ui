'use client';

import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export type LineChartTooltipContentProps = ChartTooltip.Content.Props;

export function LineChartTooltipContent(props: LineChartTooltipContentProps) {
  return <ChartTooltip.Content {...props} />;
}
