import type { ComposedChartProps } from '@/components/ComposedChart/components/ComposedChart';
import { ComposedChart as Component } from '@/components/ComposedChart/components/ComposedChart';
import type { ComposedChartAreaProps } from '@/components/ComposedChart/components/ComposedChartArea';
import { ComposedChartArea } from '@/components/ComposedChart/components/ComposedChartArea';
import type { ComposedChartBarProps } from '@/components/ComposedChart/components/ComposedChartBar';
import { ComposedChartBar } from '@/components/ComposedChart/components/ComposedChartBar';
import type { ComposedChartGridProps } from '@/components/ComposedChart/components/ComposedChartGrid';
import { ComposedChartGrid } from '@/components/ComposedChart/components/ComposedChartGrid';
import type { ComposedChartLineProps } from '@/components/ComposedChart/components/ComposedChartLine';
import { ComposedChartLine } from '@/components/ComposedChart/components/ComposedChartLine';
import type { ComposedChartTooltipProps } from '@/components/ComposedChart/components/ComposedChartTooltip';
import { ComposedChartTooltip } from '@/components/ComposedChart/components/ComposedChartTooltip';
import type { ComposedChartTooltipContentProps } from '@/components/ComposedChart/components/ComposedChartTooltipContent';
import { ComposedChartTooltipContent } from '@/components/ComposedChart/components/ComposedChartTooltipContent';
import type { ComposedChartXAxisProps } from '@/components/ComposedChart/components/ComposedChartXAxis';
import { ComposedChartXAxis } from '@/components/ComposedChart/components/ComposedChartXAxis';
import type { ComposedChartYAxisProps } from '@/components/ComposedChart/components/ComposedChartYAxis';
import { ComposedChartYAxis } from '@/components/ComposedChart/components/ComposedChartYAxis';

export const ComposedChart = Object.assign(Component, {
  Bar: ComposedChartBar,
  Line: ComposedChartLine,
  Area: ComposedChartArea,
  XAxis: ComposedChartXAxis,
  YAxis: ComposedChartYAxis,
  Grid: ComposedChartGrid,
  Tooltip: ComposedChartTooltip,
  TooltipContent: ComposedChartTooltipContent,
});

export namespace ComposedChart {
  export type Props = ComposedChartProps;

  export namespace Bar {
    export type Props = ComposedChartBarProps;
  }
  export namespace Line {
    export type Props = ComposedChartLineProps;
  }
  export namespace Area {
    export type Props = ComposedChartAreaProps;
  }
  export namespace XAxis {
    export type Props = ComposedChartXAxisProps;
  }
  export namespace YAxis {
    export type Props = ComposedChartYAxisProps;
  }
  export namespace Grid {
    export type Props = ComposedChartGridProps;
  }
  export namespace Tooltip {
    export type Props = ComposedChartTooltipProps;
  }
  export namespace TooltipContent {
    export type Props = ComposedChartTooltipContentProps;
  }
}
