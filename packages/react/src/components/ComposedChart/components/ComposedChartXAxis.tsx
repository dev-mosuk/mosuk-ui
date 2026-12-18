'use client';

import { COMPOSED_CHART_X_AXIS_DEFAULT_IS_HIDDEN } from '@/components/ComposedChart/constants/ComposedChart.constant';
import type { ComponentProps } from 'react';
import React from 'react';
import { XAxis } from 'recharts';

export type ComposedChartXAxisProps = Omit<
  ComponentProps<typeof XAxis>,
  'hide'
> & {
  isHidden?: boolean;
  /** @deprecated Use `isHidden` */
  hide?: never;
};

export function ComposedChartXAxis({
  isHidden = COMPOSED_CHART_X_AXIS_DEFAULT_IS_HIDDEN,
  hide: _hide,
  ...rest
}: ComposedChartXAxisProps) {
  return <XAxis hide={isHidden} {...rest} />;
}

ComposedChartXAxis.displayName = 'XAxis';
