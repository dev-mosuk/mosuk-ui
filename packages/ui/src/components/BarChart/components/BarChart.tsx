'use client';

import {
  BAR_CHART_DEFAULT_LAYOUT,
  BAR_CHART_DEFAULT_MARGIN,
  BAR_CHART_Y_AXIS_DEFAULT_WIDTH,
} from '@/components/BarChart/constants/BarChart.constant';
import styles from '@/components/BarChart/styles/styles.module.css';
import { adaptAxisChildren } from '@/components/BarChart/utilities/barChartAdaptAxisChildren.utility';
import classNames from 'classnames';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import React from 'react';
import type { BarChart as RechartsBarChartType } from 'recharts';
import { BarChart as RechartsBarChart, ResponsiveContainer } from 'recharts';

type RechartsBarChartProps = ComponentProps<typeof RechartsBarChartType>;

export interface BarChartProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  data?: RechartsBarChartProps['data'];
  layout?: RechartsBarChartProps['layout'];
  margin?: RechartsBarChartProps['margin'];
  children?: ReactNode;
}

export function BarChart({
  data,
  layout = BAR_CHART_DEFAULT_LAYOUT,
  margin = BAR_CHART_DEFAULT_MARGIN,
  className,
  children,
  ...rest
}: BarChartProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-bar-chart',
        'group/bar-chart',
        styles.barChart,
        className,
      )}
    >
      <ResponsiveContainer width='100%' height='100%'>
        <RechartsBarChart data={data} layout={layout} margin={margin}>
          {adaptAxisChildren(children, BAR_CHART_Y_AXIS_DEFAULT_WIDTH)}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}