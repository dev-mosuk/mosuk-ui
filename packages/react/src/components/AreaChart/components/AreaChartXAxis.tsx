'use client';

import { AREA_CHART_X_AXIS_DEFAULT_IS_HIDDEN } from '@/components/AreaChart/constants/AreaChart.constant';
import type { ComponentProps } from 'react';
import React from 'react';
import { XAxis } from 'recharts';

export type AreaChartXAxisProps = Omit<ComponentProps<typeof XAxis>, 'hide'> & {
  isHidden?: boolean;
  /** @deprecated Use `isHidden` */
  hide?: never;
};

export function AreaChartXAxis({
  isHidden = AREA_CHART_X_AXIS_DEFAULT_IS_HIDDEN,
  hide: _hide,
  ...rest
}: AreaChartXAxisProps) {
  return <XAxis hide={isHidden} {...rest} />;
}

AreaChartXAxis.displayName = 'XAxis';
