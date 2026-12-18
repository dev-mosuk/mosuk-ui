import type { BarChartProps } from '@/components/BarChart/components/BarChart';
import { BarChart as Component } from '@/components/BarChart/components/BarChart';
import type { BarChartBarProps } from '@/components/BarChart/components/BarChartBar';
import { BarChartBar } from '@/components/BarChart/components/BarChartBar';
import type { BarChartGridProps } from '@/components/BarChart/components/BarChartGrid';
import { BarChartGrid } from '@/components/BarChart/components/BarChartGrid';
import type { BarChartTooltipProps } from '@/components/BarChart/components/BarChartTooltip';
import { BarChartTooltip } from '@/components/BarChart/components/BarChartTooltip';
import type { BarChartTooltipContentProps } from '@/components/BarChart/components/BarChartTooltipContent';
import { BarChartTooltipContent } from '@/components/BarChart/components/BarChartTooltipContent';
import type { BarChartXAxisProps } from '@/components/BarChart/components/BarChartXAxis';
import { BarChartXAxis } from '@/components/BarChart/components/BarChartXAxis';
import type { BarChartYAxisProps } from '@/components/BarChart/components/BarChartYAxis';
import { BarChartYAxis } from '@/components/BarChart/components/BarChartYAxis';

export const BarChart = Object.assign(Component, {
  Bar: BarChartBar,
  XAxis: BarChartXAxis,
  YAxis: BarChartYAxis,
  Grid: BarChartGrid,
  Tooltip: BarChartTooltip,
  TooltipContent: BarChartTooltipContent,
});

export namespace BarChart {
  export type Props = BarChartProps;

  export namespace Bar {
    export type Props = BarChartBarProps;
  }

  export namespace XAxis {
    export type Props = BarChartXAxisProps;
  }

  export namespace YAxis {
    export type Props = BarChartYAxisProps;
  }

  export namespace Grid {
    export type Props = BarChartGridProps;
  }

  export namespace Tooltip {
    export type Props = BarChartTooltipProps;
  }

  export namespace TooltipContent {
    export type Props = BarChartTooltipContentProps;
  }
}
