'use client';

import { RadialChartTooltipContent } from '@/components/RadialChart/components/RadialChartTooltipContent';
import type { ComponentProps } from 'react';
import React from 'react';
import { Tooltip } from 'recharts';

export type RadialChartTooltipProps = ComponentProps<typeof Tooltip>;

export function RadialChartTooltip({
  content = <RadialChartTooltipContent />,
  ...rest
}: RadialChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

RadialChartTooltip.displayName = 'Tooltip';
