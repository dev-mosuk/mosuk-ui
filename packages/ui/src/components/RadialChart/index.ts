import type { RadialChartProps } from '@/components/RadialChart/components/RadialChart';
import { RadialChart as Component } from '@/components/RadialChart/components/RadialChart';
import type { RadialChartAngleAxisProps } from '@/components/RadialChart/components/RadialChartAngleAxis';
import { RadialChartAngleAxis } from '@/components/RadialChart/components/RadialChartAngleAxis';
import type { RadialChartBarProps } from '@/components/RadialChart/components/RadialChartBar';
import { RadialChartBar } from '@/components/RadialChart/components/RadialChartBar';
import type { RadialChartCellProps } from '@/components/RadialChart/components/RadialChartCell';
import { RadialChartCell } from '@/components/RadialChart/components/RadialChartCell';
import type { RadialChartTooltipProps } from '@/components/RadialChart/components/RadialChartTooltip';
import { RadialChartTooltip } from '@/components/RadialChart/components/RadialChartTooltip';
import type { RadialChartTooltipContentProps } from '@/components/RadialChart/components/RadialChartTooltipContent';
import { RadialChartTooltipContent } from '@/components/RadialChart/components/RadialChartTooltipContent';

export const RadialChart = Object.assign(Component, {
  Bar: RadialChartBar,
  Cell: RadialChartCell,
  AngleAxis: RadialChartAngleAxis,
  Tooltip: RadialChartTooltip,
  TooltipContent: RadialChartTooltipContent,
});

export namespace RadialChart {
  export type Props = RadialChartProps;

  export namespace Bar {
    export type Props = RadialChartBarProps;
  }

  export namespace Cell {
    export type Props = RadialChartCellProps;
  }

  export namespace AngleAxis {
    export type Props = RadialChartAngleAxisProps;
  }

  export namespace Tooltip {
    export type Props = RadialChartTooltipProps;
  }

  export namespace TooltipContent {
    export type Props = RadialChartTooltipContentProps;
  }
}
