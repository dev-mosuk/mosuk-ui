'use client';

import { LINE_CHART_X_AXIS_DEFAULT_IS_HIDDEN } from '@/components/LineChart/constants/LineChart.constant';
import type { ComponentProps } from 'react';
import React from 'react';
import { XAxis } from 'recharts';

export type LineChartXAxisProps = Omit<ComponentProps<typeof XAxis>, 'hide'> & {
  isHidden?: boolean;
  /** @deprecated Use `isHidden` */
  hide?: never;
};

export function LineChartXAxis({
  isHidden = LINE_CHART_X_AXIS_DEFAULT_IS_HIDDEN,
  hide: _hide,
  ...rest
}: LineChartXAxisProps) {
  return <XAxis hide={isHidden} {...rest} />;
}

LineChartXAxis.displayName = 'XAxis';
