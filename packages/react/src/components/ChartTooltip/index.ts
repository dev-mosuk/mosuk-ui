import { ChartTooltip as Component } from '@/components/ChartTooltip/components/component';
import { ChartTooltipProps } from '@/components/ChartTooltip/components/component.interface';
import { ChartTooltipContent } from '@/components/ChartTooltip/components/content/component';
import { ChartTooltipContentProps } from '@/components/ChartTooltip/components/content/component.interface';
import { ChartTooltipHeader } from '@/components/ChartTooltip/components/header/component';
import { ChartTooltipHeaderProps } from '@/components/ChartTooltip/components/header/component.interface';
import { ChartTooltipIndicator } from '@/components/ChartTooltip/components/indicator/component';
import { ChartTooltipIndicatorProps } from '@/components/ChartTooltip/components/indicator/component.interface';
import { ChartTooltipItem } from '@/components/ChartTooltip/components/item/component';
import { ChartTooltipItemProps } from '@/components/ChartTooltip/components/item/component.interface';
import { ChartTooltipLabel } from '@/components/ChartTooltip/components/label/component';
import { ChartTooltipLabelProps } from '@/components/ChartTooltip/components/label/component.interface';
import { ChartTooltipValue } from '@/components/ChartTooltip/components/value/component';
import { ChartTooltipValueProps } from '@/components/ChartTooltip/components/value/component.interface';
import { TooltipVariant } from '@/components/Tooltip/enums/component.enums';

export const ChartTooltip = Object.assign(Component, {
  Header: ChartTooltipHeader,
  Item: ChartTooltipItem,
  Indicator: ChartTooltipIndicator,
  Label: ChartTooltipLabel,
  Value: ChartTooltipValue,
  Content: ChartTooltipContent,
  ENUMS: {
    Variant: TooltipVariant,
  },
});

export namespace ChartTooltip {
  export type Props = ChartTooltipProps;

  export namespace Header {
    export type Props = ChartTooltipHeaderProps;
  }

  export namespace Item {
    export type Props = ChartTooltipItemProps;
  }

  export namespace Indicator {
    export type Props = ChartTooltipIndicatorProps;
  }

  export namespace Label {
    export type Props = ChartTooltipLabelProps;
  }

  export namespace Value {
    export type Props = ChartTooltipValueProps;
  }

  export namespace Content {
    export type Props = ChartTooltipContentProps;
  }
}
