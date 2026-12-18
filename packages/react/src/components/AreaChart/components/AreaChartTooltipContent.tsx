'use client';

import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export type AreaChartTooltipContentProps = ChartTooltip.Content.Props;

export function AreaChartTooltipContent(props: AreaChartTooltipContentProps) {
  return <ChartTooltip.Content {...props} />;
}
