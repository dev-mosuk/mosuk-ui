import { ChartTooltipValueProps } from '@/components/ChartTooltip/components/value/component.interface';
import styles from '@/components/ChartTooltip/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChartTooltipValue({
  className,
  children,
  ...rest
}: ChartTooltipValueProps) {
  return (
    <span {...rest} className={classNames(styles.value, className)}>
      {children}
    </span>
  );
}
