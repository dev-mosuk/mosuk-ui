'use client';

import { CHART_LEGEND_DEFAULT_INDICATOR } from '@/components/ChartLegend/constants/ChartLegend.constant';
import { ChartLegendContext } from '@/components/ChartLegend/contexts/ChartLegend.context';
import { ChartLegendIndicator } from '@/components/ChartLegend/enums/ChartLegend.enums';
import styles from '@/components/ChartLegend/styles/styles.module.css';
import classNames from 'classnames';
import type { HTMLAttributes } from 'react';
import React, { useMemo } from 'react';

export interface ChartLegendProps extends HTMLAttributes<HTMLDivElement> {
  indicator?: ChartLegendIndicator | `${ChartLegendIndicator}`;
}

export function ChartLegend({
  indicator = CHART_LEGEND_DEFAULT_INDICATOR,
  className,
  children,
  ...rest
}: ChartLegendProps) {
  const value = useMemo(() => ({ indicator }), [indicator]);

  return (
    <ChartLegendContext.Provider value={value}>
      <div
        {...rest}
        data-indicator={indicator}
        className={classNames(
          'mosuk-chart-legend',
          'group/chart-legend',
          styles.chartLegend,
          className,
        )}
      >
        {children}
      </div>
    </ChartLegendContext.Provider>
  );
}