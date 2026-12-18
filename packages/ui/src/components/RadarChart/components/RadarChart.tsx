'use client';

import styles from '@/components/RadarChart/styles/styles.module.css';
import classNames from 'classnames';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import React from 'react';
import type { RadarChart as RechartsChartType } from 'recharts';
import { RadarChart as RechartsChart, ResponsiveContainer } from 'recharts';

type RechartsChartProps = ComponentProps<typeof RechartsChartType>;

export interface RadarChartProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  data?: RechartsChartProps['data'];
  children?: ReactNode;
}

export function RadarChart({
  data,
  className,
  children,
  ...rest
}: RadarChartProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-radar-chart',
        'group/radar-chart',
        styles.radarChart,
        className,
      )}
    >
      <ResponsiveContainer width='100%' height='100%'>
        <RechartsChart data={data}>{children}</RechartsChart>
      </ResponsiveContainer>
    </div>
  );
}