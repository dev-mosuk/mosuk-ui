import styles from '@/components/ChartLegend/styles/styles.module.css';
import classNames from 'classnames';
import type { HTMLAttributes } from 'react';
import React from 'react';

export type ChartLegendLabelProps = HTMLAttributes<HTMLSpanElement>;

export function ChartLegendLabel({
  className,
  children,
  ...rest
}: ChartLegendLabelProps) {
  return (
    <span {...rest} className={classNames(styles.label, className)}>
      {children}
    </span>
  );
}
