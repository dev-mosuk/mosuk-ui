'use client';

import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export type RadarChartTooltipContentProps = ChartTooltip.Content.Props;

export function RadarChartTooltipContent(props: RadarChartTooltipContentProps) {
  return <ChartTooltip.Content {...props} />;
}
