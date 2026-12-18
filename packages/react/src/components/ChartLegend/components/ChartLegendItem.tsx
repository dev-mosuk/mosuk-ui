import styles from '@/components/ChartLegend/styles/styles.module.css';
import classNames from 'classnames';
import type { HTMLAttributes } from 'react';
import React from 'react';

export type ChartLegendItemProps = HTMLAttributes<HTMLDivElement>;

export function ChartLegendItem({
  className,
  children,
  ...rest
}: ChartLegendItemProps) {
  return (
    <div {...rest} className={classNames(styles.item, className)}>
      {children}
    </div>
  );
}
