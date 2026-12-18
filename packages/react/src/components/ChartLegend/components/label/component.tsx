import { ChartLegendLabelProps } from '@/components/ChartLegend/components/label/component.interface';
import styles from '@/components/ChartLegend/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
