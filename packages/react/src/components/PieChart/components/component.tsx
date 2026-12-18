'use client';

import { PieChartProps } from '@/components/PieChart/components/component.interface';
import styles from '@/components/PieChart/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import { PieChart as RechartsChart, ResponsiveContainer } from 'recharts';

export function PieChart({
  className,
  children,
  ...rest
}: PieChartProps) {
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
        <RechartsChart>{children}</RechartsChart>
      </ResponsiveContainer>
    </div>
  );
}
