import { ChartTooltip } from '@/components/ChartTooltip/components/ChartTooltip';
import { ChartTooltipHeader } from '@/components/ChartTooltip/components/ChartTooltipHeader';
import { ChartTooltipIndicator as ChartTooltipIndicatorSlot } from '@/components/ChartTooltip/components/ChartTooltipIndicator';
import { ChartTooltipItem } from '@/components/ChartTooltip/components/ChartTooltipItem';
import { ChartTooltipLabel } from '@/components/ChartTooltip/components/ChartTooltipLabel';
import { ChartTooltipValue } from '@/components/ChartTooltip/components/ChartTooltipValue';
import {
  CHART_TOOLTIP_CONTENT_DEFAULT_IS_HEADER_HIDDEN,
  CHART_TOOLTIP_DEFAULT_INDICATOR,
} from '@/components/ChartTooltip/constants/ChartTooltip.constant';
import type { ChartTooltipIndicator } from '@/components/ChartTooltip/contexts/ChartTooltip.context';
import React, { type ReactNode } from 'react';
import type {
  NameType,
  Payload,
  ValueType,
} from 'recharts/types/component/DefaultTooltipContent';

export type ChartTooltipContentProps = {
  active?: boolean;
  payload?: Array<Payload<ValueType, NameType>>;
  label?: string | number;
  isHeaderHidden?: boolean;
  indicator?: ChartTooltipIndicator;
  labelFormatter?: (label: string | number) => ReactNode;
  valueFormatter?: (value: string | number) => ReactNode;
};

export function ChartTooltipContent({
  active,
  payload,
  label,
  isHeaderHidden = CHART_TOOLTIP_CONTENT_DEFAULT_IS_HEADER_HIDDEN,
  indicator = CHART_TOOLTIP_DEFAULT_INDICATOR,
  labelFormatter,
  valueFormatter,
}: ChartTooltipContentProps) {
  if (!active || !payload?.length) {
    return null;
  }

  const header =
    label == null
      ? null
      : labelFormatter
        ? labelFormatter(label)
        : String(label);

  return (
    <ChartTooltip isActive indicator={indicator}>
      {!isHeaderHidden && header != null ? (
        <ChartTooltipHeader>{header}</ChartTooltipHeader>
      ) : null}
      {payload.map((entry, index) => {
        const value = entry.value;
        const color =
          (typeof entry.color === 'string' && entry.color) ||
          (typeof entry.fill === 'string' && entry.fill) ||
          'var(--color-chart-1)';
        const name = entry.name ?? entry.dataKey ?? index;

        return (
          <ChartTooltipItem key={`${String(name)}-${index}`}>
            <ChartTooltipIndicatorSlot color={color} />
            <ChartTooltipLabel>{String(name)}</ChartTooltipLabel>
            <ChartTooltipValue>
              {value == null
                ? '—'
                : valueFormatter
                  ? valueFormatter(value as string | number)
                  : String(value)}
            </ChartTooltipValue>
          </ChartTooltipItem>
        );
      })}
    </ChartTooltip>
  );
}