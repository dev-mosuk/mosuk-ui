import { RadarChart as Component } from '@/components/RadarChart/components/component';
import { RadarChartProps } from '@/components/RadarChart/components/component.interface';
import { RadarChartAngleAxis } from '@/components/RadarChart/components/angle-axis/component';
import { RadarChartAngleAxisProps } from '@/components/RadarChart/components/angle-axis/component.interface';
import { RadarChartGrid } from '@/components/RadarChart/components/grid/component';
import { RadarChartGridProps } from '@/components/RadarChart/components/grid/component.interface';
import { RadarChartRadar } from '@/components/RadarChart/components/radar/component';
import { RadarChartRadarProps } from '@/components/RadarChart/components/radar/component.interface';
import { RadarChartRadiusAxis } from '@/components/RadarChart/components/radius-axis/component';
import { RadarChartRadiusAxisProps } from '@/components/RadarChart/components/radius-axis/component.interface';
import { RadarChartTooltip } from '@/components/RadarChart/components/tooltip/component';
import { RadarChartTooltipProps } from '@/components/RadarChart/components/tooltip/component.interface';
import { RadarChartTooltipContent } from '@/components/RadarChart/components/tooltip-content/component';
import { RadarChartTooltipContentProps } from '@/components/RadarChart/components/tooltip-content/component.interface';

export const RadarChart = Object.assign(Component, {
  Radar: RadarChartRadar,
  Grid: RadarChartGrid,
  AngleAxis: RadarChartAngleAxis,
  RadiusAxis: RadarChartRadiusAxis,
  Tooltip: RadarChartTooltip,
  TooltipContent: RadarChartTooltipContent,
});

export namespace RadarChart {
  export type Props = RadarChartProps;

  export namespace Radar {
    export type Props = RadarChartRadarProps;
  }

  export namespace Grid {
    export type Props = RadarChartGridProps;
  }

  export namespace AngleAxis {
    export type Props = RadarChartAngleAxisProps;
  }

  export namespace RadiusAxis {
    export type Props = RadarChartRadiusAxisProps;
  }

  export namespace Tooltip {
    export type Props = RadarChartTooltipProps;
  }

  export namespace TooltipContent {
    export type Props = RadarChartTooltipContentProps;
  }
}
