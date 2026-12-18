import type { ChartLegendProps } from '@/components/ChartLegend/components/ChartLegend';
import { ChartLegend as Component } from '@/components/ChartLegend/components/ChartLegend';
import type { ChartLegendIndicatorProps } from '@/components/ChartLegend/components/ChartLegendIndicator';
import { ChartLegendIndicator as IndicatorPart } from '@/components/ChartLegend/components/ChartLegendIndicator';
import type { ChartLegendItemProps } from '@/components/ChartLegend/components/ChartLegendItem';
import { ChartLegendItem } from '@/components/ChartLegend/components/ChartLegendItem';
import type { ChartLegendLabelProps } from '@/components/ChartLegend/components/ChartLegendLabel';
import { ChartLegendLabel } from '@/components/ChartLegend/components/ChartLegendLabel';
import {
  ChartLegendIndicator,
  ChartLegendTone,
} from '@/components/ChartLegend/enums/ChartLegend.enums';

export const ChartLegend = Object.assign(Component, {
  Item: ChartLegendItem,
  Indicator: IndicatorPart,
  Label: ChartLegendLabel,
  ENUMS: {
    Tone: ChartLegendTone,
    Indicator: ChartLegendIndicator,
  },
});

export namespace ChartLegend {
  export type Props = ChartLegendProps;

  export namespace Item {
    export type Props = ChartLegendItemProps;
  }

  export namespace Indicator {
    export type Props = ChartLegendIndicatorProps;
  }

  export namespace Label {
    export type Props = ChartLegendLabelProps;
  }
}
