import { ChartTooltipHeaderProps } from '@/components/ChartTooltip/components/header/component.interface';
import styles from '@/components/ChartTooltip/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChartTooltipHeader({
  className,
  children,
  ...rest
}: ChartTooltipHeaderProps) {
  return (
    <div
      {...rest}
      className={classNames(styles.header, className)}
    >
      {children}
    </div>
  );
}
