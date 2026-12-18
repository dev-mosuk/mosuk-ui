'use client';

import {
  AREA_CHART_DEFAULT_MARGIN,
  AREA_CHART_Y_AXIS_DEFAULT_WIDTH,
} from '@/components/AreaChart/constants/AreaChart.constant';
import styles from '@/components/AreaChart/styles/styles.module.css';
import { adaptAxisChildren } from '@/components/AreaChart/utilities/areaChartAdaptAxisChildren.utility';
import classNames from 'classnames';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import React from 'react';
import type { AreaChart as RechartsChartType } from 'recharts';
import { AreaChart as RechartsChart, ResponsiveContainer } from 'recharts';

type RechartsChartProps = ComponentProps<typeof RechartsChartType>;

export interface AreaChartProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  data?: RechartsChartProps['data'];
  margin?: RechartsChartProps['margin'];
  children?: ReactNode;
}

export function AreaChart({
  data,
  margin = AREA_CHART_DEFAULT_MARGIN,
  className,
  children,
  ...rest
}: AreaChartProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-area-chart',
        'group/area-chart',
        styles.areaChart,
        className,
      )}
    >
      <ResponsiveContainer width='100%' height='100%'>
        <RechartsChart data={data} margin={margin}>
          {adaptAxisChildren(children, AREA_CHART_Y_AXIS_DEFAULT_WIDTH)}
        </RechartsChart>
      </ResponsiveContainer>
    </div>
  );
}
