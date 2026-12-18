'use client';

import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export type RadialChartTooltipContentProps = ChartTooltip.Content.Props;

export function RadialChartTooltipContent(
  props: RadialChartTooltipContentProps,
) {
  return <ChartTooltip.Content {...props} />;
}
