import { ChartTooltipIndicatorProps } from '@/components/ChartTooltip/components/indicator/component.interface';
import { useChartTooltip } from '@/components/ChartTooltip/hooks/hook';
import styles from '@/components/ChartTooltip/styles/styles.module.css';
import classNames from 'classnames';
import React, { type CSSProperties } from 'react';

export function ChartTooltipIndicator({
  color,
  className,
  style,
  ...rest
}: ChartTooltipIndicatorProps) {
  const { indicator } = useChartTooltip();

  return (
    <span
      {...rest}
      data-shape={indicator}
      style={
        {
          ...(color ? { '--chart-tooltip-indicator': color } : undefined),
          ...style,
        } as CSSProperties
      }
      className={classNames(styles.indicator, className)}
    />
  );
}
