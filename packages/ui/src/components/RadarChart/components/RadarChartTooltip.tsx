'use client';

import { RadarChartTooltipContent } from '@/components/RadarChart/components/RadarChartTooltipContent';
import type { ComponentProps } from 'react';
import React from 'react';
import { Tooltip } from 'recharts';

export type RadarChartTooltipProps = ComponentProps<typeof Tooltip>;

export function RadarChartTooltip({
  content = <RadarChartTooltipContent />,
  ...rest
}: RadarChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

RadarChartTooltip.displayName = 'Tooltip';
