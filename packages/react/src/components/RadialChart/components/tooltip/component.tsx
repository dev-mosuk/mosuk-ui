'use client';

import { RadialChartTooltipContent } from '@/components/RadialChart/components/tooltip-content/component';
import { RadialChartTooltipProps } from '@/components/RadialChart/components/tooltip/component.interface';
import React from 'react';
import { Tooltip } from 'recharts';

export function RadialChartTooltip({
  content = <RadialChartTooltipContent />,
  ...rest
}: RadialChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

RadialChartTooltip.displayName = 'Tooltip';
