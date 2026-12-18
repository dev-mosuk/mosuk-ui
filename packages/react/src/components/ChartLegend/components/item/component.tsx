import { ChartLegendItemProps } from '@/components/ChartLegend/components/item/component.interface';
import styles from '@/components/ChartLegend/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
