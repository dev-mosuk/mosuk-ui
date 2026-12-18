'use client';

import {
  LINE_CHART_Y_AXIS_DEFAULT_IS_HIDDEN,
  LINE_CHART_Y_AXIS_DEFAULT_WIDTH,
} from '@/components/LineChart/constants/LineChart.constant';
import type { ComponentProps } from 'react';
import React from 'react';
import { YAxis } from 'recharts';

export type LineChartYAxisProps = Omit<
  ComponentProps<typeof YAxis>,
  'hide' | 'width'
> & {
  width?: number;
  isHidden?: boolean;
  /** @deprecated Use `isHidden` */
  hide?: never;
};

export function LineChartYAxis({
  width = LINE_CHART_Y_AXIS_DEFAULT_WIDTH,
  isHidden = LINE_CHART_Y_AXIS_DEFAULT_IS_HIDDEN,
  hide: _hide,
  ...rest
}: LineChartYAxisProps) {
  return <YAxis width={width} hide={isHidden} {...rest} />;
}

LineChartYAxis.displayName = 'YAxis';
