import { PieChart as Component } from '@/components/PieChart/components/component';
import { PieChartProps } from '@/components/PieChart/components/component.interface';
import { PieChartCell } from '@/components/PieChart/components/cell/component';
import { PieChartCellProps } from '@/components/PieChart/components/cell/component.interface';
import { PieChartLabel } from '@/components/PieChart/components/label/component';
import { PieChartLabelProps } from '@/components/PieChart/components/label/component.interface';
import { PieChartPie } from '@/components/PieChart/components/pie/component';
import { PieChartPieProps } from '@/components/PieChart/components/pie/component.interface';
import { PieChartTooltip } from '@/components/PieChart/components/tooltip/component';
import { PieChartTooltipProps } from '@/components/PieChart/components/tooltip/component.interface';
import { PieChartTooltipContent } from '@/components/PieChart/components/tooltip-content/component';
import { PieChartTooltipContentProps } from '@/components/PieChart/components/tooltip-content/component.interface';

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
