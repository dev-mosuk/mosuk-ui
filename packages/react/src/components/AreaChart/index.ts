import type { AreaChartProps } from '@/components/AreaChart/components/AreaChart';
import { AreaChart as Component } from '@/components/AreaChart/components/AreaChart';
import type { AreaChartAreaProps } from '@/components/AreaChart/components/AreaChartArea';
import { AreaChartArea } from '@/components/AreaChart/components/AreaChartArea';
import type { AreaChartGridProps } from '@/components/AreaChart/components/AreaChartGrid';
import { AreaChartGrid } from '@/components/AreaChart/components/AreaChartGrid';
import type { AreaChartTooltipProps } from '@/components/AreaChart/components/AreaChartTooltip';
import { AreaChartTooltip } from '@/components/AreaChart/components/AreaChartTooltip';
import type { AreaChartTooltipContentProps } from '@/components/AreaChart/components/AreaChartTooltipContent';
import { AreaChartTooltipContent } from '@/components/AreaChart/components/AreaChartTooltipContent';
import type { AreaChartXAxisProps } from '@/components/AreaChart/components/AreaChartXAxis';
import { AreaChartXAxis } from '@/components/AreaChart/components/AreaChartXAxis';
import type { AreaChartYAxisProps } from '@/components/AreaChart/components/AreaChartYAxis';
import { AreaChartYAxis } from '@/components/AreaChart/components/AreaChartYAxis';

export const AreaChart = Object.assign(Component, {
  Area: AreaChartArea,
  XAxis: AreaChartXAxis,
  YAxis: AreaChartYAxis,
  Grid: AreaChartGrid,
  Tooltip: AreaChartTooltip,
  TooltipContent: AreaChartTooltipContent,
});

export namespace AreaChart {
  export type Props = AreaChartProps;

  export namespace Area {
    export type Props = AreaChartAreaProps;
  }
  export namespace XAxis {
    export type Props = AreaChartXAxisProps;
  }
  export namespace YAxis {
    export type Props = AreaChartYAxisProps;
  }
  export namespace Grid {
    export type Props = AreaChartGridProps;
  }
  export namespace Tooltip {
    export type Props = AreaChartTooltipProps;
  }
  export namespace TooltipContent {
    export type Props = AreaChartTooltipContentProps;
  }
}
