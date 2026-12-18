'use client';

import { BarChartTooltipContent } from '@/components/BarChart/components/BarChartTooltipContent';
import type { ComponentProps } from 'react';
import React from 'react';
import { Tooltip } from 'recharts';

export type BarChartTooltipProps = ComponentProps<typeof Tooltip>;

export function BarChartTooltip({
  cursor = { fill: 'var(--bar-chart-cursor)' },
  content = <BarChartTooltipContent />,
  ...rest
}: BarChartTooltipProps) {
  return <Tooltip cursor={cursor} content={content} {...rest} />;
}

BarChartTooltip.displayName = 'Tooltip';
