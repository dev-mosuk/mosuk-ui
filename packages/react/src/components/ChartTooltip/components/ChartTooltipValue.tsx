import styles from '@/components/ChartTooltip/styles/styles.module.css';
import classNames from 'classnames';
import React, { type HTMLAttributes } from 'react';

export type ChartTooltipValueProps = HTMLAttributes<HTMLSpanElement>;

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