'use client';

import {
  BAR_CHART_Y_AXIS_DEFAULT_IS_HIDDEN,
  BAR_CHART_Y_AXIS_DEFAULT_WIDTH,
} from '@/components/BarChart/constants/BarChart.constant';
import type { ComponentProps } from 'react';
import React from 'react';
import { YAxis } from 'recharts';

export type BarChartYAxisProps = Omit<
  ComponentProps<typeof YAxis>,
  'hide' | 'width'
> & {
  width?: number;
  isHidden?: boolean;
  /** @deprecated Use `isHidden` */
  hide?: never;
};

export function BarChartYAxis({
  width = BAR_CHART_Y_AXIS_DEFAULT_WIDTH,
  isHidden = BAR_CHART_Y_AXIS_DEFAULT_IS_HIDDEN,
  hide: _hide,
  ...rest
}: BarChartYAxisProps) {
  return <YAxis width={width} hide={isHidden} {...rest} />;
}

BarChartYAxis.displayName = 'YAxis';
