import { ComposedChart as Component } from '@/components/ComposedChart/components/component';
import { ComposedChartProps } from '@/components/ComposedChart/components/component.interface';
import { ComposedChartGrid } from '@/components/ComposedChart/components/grid/component';
import { ComposedChartGridProps } from '@/components/ComposedChart/components/grid/component.interface';
import { ComposedChartTooltip } from '@/components/ComposedChart/components/tooltip/component';
import { ComposedChartTooltipProps } from '@/components/ComposedChart/components/tooltip/component.interface';
import { ComposedChartTooltipContent } from '@/components/ComposedChart/components/tooltip-content/component';
import { ComposedChartTooltipContentProps } from '@/components/ComposedChart/components/tooltip-content/component.interface';
import { ComposedChartXAxis } from '@/components/ComposedChart/components/x-axis/component';
import { ComposedChartXAxisProps } from '@/components/ComposedChart/components/x-axis/component.interface';
import { ComposedChartYAxis } from '@/components/ComposedChart/components/y-axis/component';
import { ComposedChartYAxisProps } from '@/components/ComposedChart/components/y-axis/component.interface';
import { ComposedChartBar } from '@/components/ComposedChart/components/bar/component';
import { ComposedChartBarProps } from '@/components/ComposedChart/components/bar/component.interface';
import { ComposedChartLine } from '@/components/ComposedChart/components/line/component';
import { ComposedChartLineProps } from '@/components/ComposedChart/components/line/component.interface';
import { ComposedChartArea } from '@/components/ComposedChart/components/area/component';
import { ComposedChartAreaProps } from '@/components/ComposedChart/components/area/component.interface';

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
