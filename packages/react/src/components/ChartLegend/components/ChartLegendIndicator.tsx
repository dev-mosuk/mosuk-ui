import { CHART_LEGEND_DEFAULT_TONE } from '@/components/ChartLegend/constants/ChartLegend.constant';
import { ChartLegendTone } from '@/components/ChartLegend/enums/ChartLegend.enums';
import { useChartLegend } from '@/components/ChartLegend/hooks/useChartLegend.hook';
import styles from '@/components/ChartLegend/styles/styles.module.css';
import classNames from 'classnames';
import type { HTMLAttributes } from 'react';
import React from 'react';

export interface ChartLegendIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: ChartLegendTone | `${ChartLegendTone}`;
}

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
