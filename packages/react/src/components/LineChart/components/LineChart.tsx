'use client';

import {
  LINE_CHART_DEFAULT_MARGIN,
  LINE_CHART_Y_AXIS_DEFAULT_WIDTH,
} from '@/components/LineChart/constants/LineChart.constant';
import styles from '@/components/LineChart/styles/styles.module.css';
import { adaptAxisChildren } from '@/components/LineChart/utilities/lineChartAdaptAxisChildren.utility';
import classNames from 'classnames';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import React from 'react';
import type { LineChart as RechartsChartType } from 'recharts';
import { LineChart as RechartsChart, ResponsiveContainer } from 'recharts';

type RechartsChartProps = ComponentProps<typeof RechartsChartType>;

export interface LineChartProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  data?: RechartsChartProps['data'];
  margin?: RechartsChartProps['margin'];
  children?: ReactNode;
}

export function LineChart({
  data,
  margin = LINE_CHART_DEFAULT_MARGIN,
  className,
  children,
  ...rest
}: LineChartProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-line-chart',
        'group/line-chart',
        styles.lineChart,
        className,
      )}
    >
      <ResponsiveContainer width='100%' height='100%'>
        <RechartsChart data={data} margin={margin}>
          {adaptAxisChildren(children, LINE_CHART_Y_AXIS_DEFAULT_WIDTH)}
        </RechartsChart>
      </ResponsiveContainer>
    </div>
  );
}