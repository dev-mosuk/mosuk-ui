import { ChartLegendIndicatorProps } from '@/components/ChartLegend/components/indicator/component.interface';
import { CHART_LEGEND_DEFAULT_TONE } from '@/components/ChartLegend/constants/component.constants';
import { useChartLegend } from '@/components/ChartLegend/hooks/hook';
import styles from '@/components/ChartLegend/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChartLegendIndicator({
  tone = CHART_LEGEND_DEFAULT_TONE,
  className,
  ...rest
}: ChartLegendIndicatorProps) {
  const { indicator } = useChartLegend();

  return (
    <span
      {...rest}
      data-shape={indicator}
      data-tone={tone}
      className={classNames(styles.indicator, className)}
    />
  );
}
