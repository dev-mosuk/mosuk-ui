'use client';

import { ComposedChartTooltipContent } from '@/components/ComposedChart/components/ComposedChartTooltipContent';
import type { ComponentProps } from 'react';
import React from 'react';
import { Tooltip } from 'recharts';

export type ComposedChartTooltipProps = ComponentProps<typeof Tooltip>;

export function ComposedChartTooltip({
  content = <ComposedChartTooltipContent />,
  ...rest
}: ComposedChartTooltipProps) {
  return <Tooltip content={content} {...rest} />;
}

ComposedChartTooltip.displayName = 'Tooltip';
