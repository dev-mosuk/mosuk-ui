import { ChartTooltipLabelProps } from '@/components/ChartTooltip/components/label/component.interface';
import styles from '@/components/ChartTooltip/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChartTooltipLabel({
  className,
  children,
  ...rest
}: ChartTooltipLabelProps) {
  return (
    <span {...rest} className={classNames(styles.label, className)}>
      {children}
    </span>
  );
}
