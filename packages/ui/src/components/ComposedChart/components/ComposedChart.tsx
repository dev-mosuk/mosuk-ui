'use client';

import {
  COMPOSED_CHART_DEFAULT_MARGIN,
  COMPOSED_CHART_Y_AXIS_DEFAULT_WIDTH,
} from '@/components/ComposedChart/constants/ComposedChart.constant';
import styles from '@/components/ComposedChart/styles/styles.module.css';
import { adaptAxisChildren } from '@/components/ComposedChart/utilities/composedChartAdaptAxisChildren.utility';
import classNames from 'classnames';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import React from 'react';
import type { ComposedChart as RechartsChartType } from 'recharts';
import { ComposedChart as RechartsChart, ResponsiveContainer } from 'recharts';

type RechartsChartProps = ComponentProps<typeof RechartsChartType>;

export interface ComposedChartProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  data?: RechartsChartProps['data'];
  margin?: RechartsChartProps['margin'];
  children?: ReactNode;
}

export function ComposedChart({
  data,
  margin = COMPOSED_CHART_DEFAULT_MARGIN,
  className,
  children,
  ...rest
}: ComposedChartProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-composed-chart',
        'group/composed-chart',
        styles.composedChart,
        className,
      )}
    >
      <ResponsiveContainer width='100%' height='100%'>
        <RechartsChart data={data} margin={margin}>
          {adaptAxisChildren(children, COMPOSED_CHART_Y_AXIS_DEFAULT_WIDTH)}
        </RechartsChart>
      </ResponsiveContainer>
    </div>
  );
}