'use client';

import { BAR_CHART_X_AXIS_DEFAULT_IS_HIDDEN } from '@/components/BarChart/constants/BarChart.constant';
import type { ComponentProps } from 'react';
import React from 'react';
import { XAxis } from 'recharts';

export type BarChartXAxisProps = Omit<ComponentProps<typeof XAxis>, 'hide'> & {
  isHidden?: boolean;
  /** @deprecated Use `isHidden` */
  hide?: never;
};

export function BarChartXAxis({
  isHidden = BAR_CHART_X_AXIS_DEFAULT_IS_HIDDEN,
  hide: _hide,
  ...rest
}: BarChartXAxisProps) {
  return <XAxis hide={isHidden} {...rest} />;
}

BarChartXAxis.displayName = 'XAxis';
