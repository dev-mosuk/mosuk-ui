'use client';

import { ChartTooltip } from '@/components/chart-tooltip';
import React from 'react';

export type ComposedChartTooltipContentProps = ChartTooltip.Content.Props;

export function ComposedChartTooltipContent(
  props: ComposedChartTooltipContentProps,
) {
  return <ChartTooltip.Content {...props} />;
}
