'use client';

import { RadarChartTooltipContent } from '@/components/RadarChart/components/tooltip-content/component';
import { RadarChartTooltipProps } from '@/components/RadarChart/components/tooltip/component.interface';
import React from 'react';
import { Tooltip } from 'recharts';

export function RadarChartTooltip({
  content = <RadarChartTooltipContent />,
  ...rest
}: RadarChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

RadarChartTooltip.displayName = 'Tooltip';
