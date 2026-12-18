import { ChartLegend as Component } from '@/components/ChartLegend/components/component';
import { ChartLegendProps } from '@/components/ChartLegend/components/component.interface';
import { ChartLegendIndicator as IndicatorPart } from '@/components/ChartLegend/components/indicator/component';
import { ChartLegendIndicatorProps } from '@/components/ChartLegend/components/indicator/component.interface';
import { ChartLegendItem } from '@/components/ChartLegend/components/item/component';
import { ChartLegendItemProps } from '@/components/ChartLegend/components/item/component.interface';
import { ChartLegendLabel } from '@/components/ChartLegend/components/label/component';
import { ChartLegendLabelProps } from '@/components/ChartLegend/components/label/component.interface';
import {
  ChartLegendIndicator,
  ChartLegendTone,
} from '@/components/ChartLegend/enums/component.enums';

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
