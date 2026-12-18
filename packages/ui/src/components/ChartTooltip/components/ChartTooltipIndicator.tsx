import { useChartTooltip } from '@/components/ChartTooltip/hooks/useChartTooltip.hook';
import styles from '@/components/ChartTooltip/styles/styles.module.css';
import classNames from 'classnames';
import React, { type CSSProperties, type HTMLAttributes } from 'react';

export type ChartTooltipIndicatorProps = HTMLAttributes<HTMLSpanElement> & {
  color?: string;
};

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