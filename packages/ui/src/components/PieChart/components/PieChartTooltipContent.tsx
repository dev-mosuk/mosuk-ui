'use client';

import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export type PieChartTooltipContentProps = ChartTooltip.Content.Props;

export function PieChartTooltipContent(props: PieChartTooltipContentProps) {
  return <ChartTooltip.Content {...props} />;
}
