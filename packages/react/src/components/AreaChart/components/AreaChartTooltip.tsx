'use client';

import { AreaChartTooltipContent } from '@/components/AreaChart/components/AreaChartTooltipContent';
import type { ComponentProps } from 'react';
import React from 'react';
import { Tooltip } from 'recharts';

export type AreaChartTooltipProps = ComponentProps<typeof Tooltip>;

export function AreaChartTooltip({
  content = <AreaChartTooltipContent />,
  ...rest
}: AreaChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

AreaChartTooltip.displayName = 'Tooltip';
