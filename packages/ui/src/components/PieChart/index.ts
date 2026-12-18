import type { PieChartProps } from '@/components/PieChart/components/PieChart';
import { PieChart as Component } from '@/components/PieChart/components/PieChart';
import type { PieChartCellProps } from '@/components/PieChart/components/PieChartCell';
import { PieChartCell } from '@/components/PieChart/components/PieChartCell';
import type { PieChartLabelProps } from '@/components/PieChart/components/PieChartLabel';
import { PieChartLabel } from '@/components/PieChart/components/PieChartLabel';
import type { PieChartPieProps } from '@/components/PieChart/components/PieChartPie';
import { PieChartPie } from '@/components/PieChart/components/PieChartPie';
import type { PieChartTooltipProps } from '@/components/PieChart/components/PieChartTooltip';
import { PieChartTooltip } from '@/components/PieChart/components/PieChartTooltip';
import type { PieChartTooltipContentProps } from '@/components/PieChart/components/PieChartTooltipContent';
import { PieChartTooltipContent } from '@/components/PieChart/components/PieChartTooltipContent';

export const PieChart = Object.assign(Component, {
  Pie: PieChartPie,
  Cell: PieChartCell,
  Label: PieChartLabel,
  Tooltip: PieChartTooltip,
  TooltipContent: PieChartTooltipContent,
});

export namespace PieChart {
  export type Props = PieChartProps;

  export namespace Pie {
    export type Props = PieChartPieProps;
  }

  export namespace Cell {
    export type Props = PieChartCellProps;
  }

  export namespace Label {
    export type Props = PieChartLabelProps;
  }

  export namespace Tooltip {
    export type Props = PieChartTooltipProps;
  }

  export namespace TooltipContent {
    export type Props = PieChartTooltipContentProps;
  }
}
