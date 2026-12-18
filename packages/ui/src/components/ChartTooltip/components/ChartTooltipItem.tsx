import styles from '@/components/ChartTooltip/styles/styles.module.css';
import classNames from 'classnames';
import React, { type HTMLAttributes } from 'react';

export type ChartTooltipItemProps = HTMLAttributes<HTMLDivElement>;

export function ChartTooltipItem({
  className,
  children,
  ...rest
}: ChartTooltipItemProps) {
  return (
    <div {...rest} className={classNames(styles.item, className)}>
      {children}
    </div>
  );
}