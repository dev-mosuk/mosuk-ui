'use client';

import { PieChartTooltipContent } from '@/components/PieChart/components/PieChartTooltipContent';
import type { ComponentProps } from 'react';
import React from 'react';
import { Tooltip } from 'recharts';

export type PieChartTooltipProps = ComponentProps<typeof Tooltip>;

export function PieChartTooltip({
  content = <PieChartTooltipContent />,
  ...rest
}: PieChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

PieChartTooltip.displayName = 'Tooltip';
