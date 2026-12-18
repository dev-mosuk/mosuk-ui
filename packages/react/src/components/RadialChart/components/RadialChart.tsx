'use client';

import {
  RADIAL_CHART_DEFAULT_BAR_SIZE,
  RADIAL_CHART_DEFAULT_END_ANGLE,
  RADIAL_CHART_DEFAULT_INNER_RADIUS,
  RADIAL_CHART_DEFAULT_OUTER_RADIUS,
  RADIAL_CHART_DEFAULT_START_ANGLE,
} from '@/components/RadialChart/constants/RadialChart.constant';
import styles from '@/components/RadialChart/styles/styles.module.css';
import classNames from 'classnames';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import React from 'react';
import type { RadialBarChart as RechartsChartType } from 'recharts';
import { RadialBarChart as RechartsChart, ResponsiveContainer } from 'recharts';

type RechartsChartProps = ComponentProps<typeof RechartsChartType>;

export interface RadialChartProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  data?: RechartsChartProps['data'];
  barSize?: RechartsChartProps['barSize'];
  innerRadius?: RechartsChartProps['innerRadius'];
  outerRadius?: RechartsChartProps['outerRadius'];
  startAngle?: RechartsChartProps['startAngle'];
  endAngle?: RechartsChartProps['endAngle'];
  children?: ReactNode;
}

export function RadialChart({
  data,
  barSize = RADIAL_CHART_DEFAULT_BAR_SIZE,
  innerRadius = RADIAL_CHART_DEFAULT_INNER_RADIUS,
  outerRadius = RADIAL_CHART_DEFAULT_OUTER_RADIUS,
  startAngle = RADIAL_CHART_DEFAULT_START_ANGLE,
  endAngle = RADIAL_CHART_DEFAULT_END_ANGLE,
  className,
  children,
  ...rest
}: RadialChartProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-radial-chart',
        'group/radial-chart',
        styles.radialChart,
        className,
      )}
    >
      <ResponsiveContainer width='100%' height='100%'>
        <RechartsChart
          data={data}
          barSize={barSize}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
        >
          {children}
        </RechartsChart>
      </ResponsiveContainer>
    </div>
  );
}