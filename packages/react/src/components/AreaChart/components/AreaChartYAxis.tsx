'use client';

import {
  AREA_CHART_Y_AXIS_DEFAULT_IS_HIDDEN,
  AREA_CHART_Y_AXIS_DEFAULT_WIDTH,
} from '@/components/AreaChart/constants/AreaChart.constant';
import type { ComponentProps } from 'react';
import React from 'react';
import { YAxis } from 'recharts';

export type AreaChartYAxisProps = Omit<
  ComponentProps<typeof YAxis>,
  'hide' | 'width'
> & {
  width?: number;
  isHidden?: boolean;
  /** @deprecated Use `isHidden` */
  hide?: never;
};

export function AreaChartYAxis({
  width = AREA_CHART_Y_AXIS_DEFAULT_WIDTH,
  isHidden = AREA_CHART_Y_AXIS_DEFAULT_IS_HIDDEN,
  hide: _hide,
  ...rest
}: AreaChartYAxisProps) {
  return <YAxis width={width} hide={isHidden} {...rest} />;
}

AreaChartYAxis.displayName = 'YAxis';
