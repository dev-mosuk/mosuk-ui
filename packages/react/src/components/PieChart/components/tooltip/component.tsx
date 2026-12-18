'use client';

import { PieChartTooltipContent } from '@/components/PieChart/components/tooltip-content/component';
import { PieChartTooltipProps } from '@/components/PieChart/components/tooltip/component.interface';
import React from 'react';
import { Tooltip } from 'recharts';

export function PieChartTooltip({
  content = <PieChartTooltipContent />,
  ...rest
}: PieChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

PieChartTooltip.displayName = 'Tooltip';
