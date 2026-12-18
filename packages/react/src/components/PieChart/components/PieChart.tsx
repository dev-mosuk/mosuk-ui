'use client';

import styles from '@/components/PieChart/styles/styles.module.css';
import classNames from 'classnames';
import type { HTMLAttributes, ReactNode } from 'react';
import React from 'react';
import { PieChart as RechartsPieChart, ResponsiveContainer } from 'recharts';

export interface PieChartProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  children?: ReactNode;
}

export function PieChart({ className, children, ...rest }: PieChartProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-pie-chart',
        'group/pie-chart',
        styles.pieChart,
        className,
      )}
    >
      <ResponsiveContainer width='100%' height='100%'>
        <RechartsPieChart>{children}</RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}