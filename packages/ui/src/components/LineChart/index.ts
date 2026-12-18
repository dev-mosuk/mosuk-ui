import type { LineChartProps } from '@/components/LineChart/components/LineChart';
import { LineChart as Component } from '@/components/LineChart/components/LineChart';
import type { LineChartGridProps } from '@/components/LineChart/components/LineChartGrid';
import { LineChartGrid } from '@/components/LineChart/components/LineChartGrid';
import type { LineChartLineProps } from '@/components/LineChart/components/LineChartLine';
import { LineChartLine } from '@/components/LineChart/components/LineChartLine';
import type { LineChartTooltipProps } from '@/components/LineChart/components/LineChartTooltip';
import { LineChartTooltip } from '@/components/LineChart/components/LineChartTooltip';
import type { LineChartTooltipContentProps } from '@/components/LineChart/components/LineChartTooltipContent';
import { LineChartTooltipContent } from '@/components/LineChart/components/LineChartTooltipContent';
import type { LineChartXAxisProps } from '@/components/LineChart/components/LineChartXAxis';
import { LineChartXAxis } from '@/components/LineChart/components/LineChartXAxis';
import type { LineChartYAxisProps } from '@/components/LineChart/components/LineChartYAxis';
import { LineChartYAxis } from '@/components/LineChart/components/LineChartYAxis';

export const LineChart = Object.assign(Component, {
  Line: LineChartLine,
  XAxis: LineChartXAxis,
  YAxis: LineChartYAxis,
  Grid: LineChartGrid,
  Tooltip: LineChartTooltip,
  TooltipContent: LineChartTooltipContent,
});

export namespace LineChart {
  export type Props = LineChartProps;

  export namespace Line {
    export type Props = LineChartLineProps;
  }
  export namespace XAxis {
    export type Props = LineChartXAxisProps;
  }
  export namespace YAxis {
    export type Props = LineChartYAxisProps;
  }
  export namespace Grid {
    export type Props = LineChartGridProps;
  }
  export namespace Tooltip {
    export type Props = LineChartTooltipProps;
  }
  export namespace TooltipContent {
    export type Props = LineChartTooltipContentProps;
  }
}
