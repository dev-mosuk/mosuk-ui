import styles from '@/components/ChartTooltip/styles/styles.module.css';
import classNames from 'classnames';
import React, { type HTMLAttributes } from 'react';

export type ChartTooltipHeaderProps = HTMLAttributes<HTMLDivElement>;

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