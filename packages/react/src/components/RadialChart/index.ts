import { RadialChart as Component } from '@/components/RadialChart/components/component';
import { RadialChartProps } from '@/components/RadialChart/components/component.interface';
import { RadialChartAngleAxis } from '@/components/RadialChart/components/angle-axis/component';
import { RadialChartAngleAxisProps } from '@/components/RadialChart/components/angle-axis/component.interface';
import { RadialChartBar } from '@/components/RadialChart/components/bar/component';
import { RadialChartBarProps } from '@/components/RadialChart/components/bar/component.interface';
import { RadialChartCell } from '@/components/RadialChart/components/cell/component';
import { RadialChartCellProps } from '@/components/RadialChart/components/cell/component.interface';
import { RadialChartTooltip } from '@/components/RadialChart/components/tooltip/component';
import { RadialChartTooltipProps } from '@/components/RadialChart/components/tooltip/component.interface';
import { RadialChartTooltipContent } from '@/components/RadialChart/components/tooltip-content/component';
import { RadialChartTooltipContentProps } from '@/components/RadialChart/components/tooltip-content/component.interface';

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
