'use client';

import {
  COMPOSED_CHART_Y_AXIS_DEFAULT_IS_HIDDEN,
  COMPOSED_CHART_Y_AXIS_DEFAULT_WIDTH,
} from '@/components/ComposedChart/constants/ComposedChart.constant';
import type { ComponentProps } from 'react';
import React from 'react';
import { YAxis } from 'recharts';

export type ComposedChartYAxisProps = Omit<
  ComponentProps<typeof YAxis>,
  'hide' | 'width'
> & {
  width?: number;
  isHidden?: boolean;
  /** @deprecated Use `isHidden` */
  hide?: never;
};

export function ComposedChartYAxis({
  width = COMPOSED_CHART_Y_AXIS_DEFAULT_WIDTH,
  isHidden = COMPOSED_CHART_Y_AXIS_DEFAULT_IS_HIDDEN,
  hide: _hide,
  ...rest
}: ComposedChartYAxisProps) {
  return <YAxis width={width} hide={isHidden} {...rest} />;
}

ComposedChartYAxis.displayName = 'YAxis';
