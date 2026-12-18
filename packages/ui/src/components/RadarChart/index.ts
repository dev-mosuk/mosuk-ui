import type { RadarChartProps } from '@/components/RadarChart/components/RadarChart';
import { RadarChart as Component } from '@/components/RadarChart/components/RadarChart';
import type { RadarChartAngleAxisProps } from '@/components/RadarChart/components/RadarChartAngleAxis';
import { RadarChartAngleAxis } from '@/components/RadarChart/components/RadarChartAngleAxis';
import type { RadarChartGridProps } from '@/components/RadarChart/components/RadarChartGrid';
import { RadarChartGrid } from '@/components/RadarChart/components/RadarChartGrid';
import type { RadarChartRadarProps } from '@/components/RadarChart/components/RadarChartRadar';
import { RadarChartRadar } from '@/components/RadarChart/components/RadarChartRadar';
import type { RadarChartRadiusAxisProps } from '@/components/RadarChart/components/RadarChartRadiusAxis';
import { RadarChartRadiusAxis } from '@/components/RadarChart/components/RadarChartRadiusAxis';
import type { RadarChartTooltipProps } from '@/components/RadarChart/components/RadarChartTooltip';
import { RadarChartTooltip } from '@/components/RadarChart/components/RadarChartTooltip';
import type { RadarChartTooltipContentProps } from '@/components/RadarChart/components/RadarChartTooltipContent';
import { RadarChartTooltipContent } from '@/components/RadarChart/components/RadarChartTooltipContent';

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
