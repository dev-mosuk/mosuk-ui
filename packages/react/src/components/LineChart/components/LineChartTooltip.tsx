'use client';

import { LineChartTooltipContent } from '@/components/LineChart/components/LineChartTooltipContent';
import type { ComponentProps } from 'react';
import React from 'react';
import { Tooltip } from 'recharts';

export type LineChartTooltipProps = ComponentProps<typeof Tooltip>;

export function LineChartTooltip({
  content = <LineChartTooltipContent />,
  ...rest
}: LineChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

LineChartTooltip.displayName = 'Tooltip';
