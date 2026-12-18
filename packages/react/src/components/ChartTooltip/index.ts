import { ChartTooltip as Component } from '@/components/ChartTooltip/components/ChartTooltip';
import type { ChartTooltipProps } from '@/components/ChartTooltip/components/ChartTooltip';
import { ChartTooltipContent } from '@/components/ChartTooltip/components/ChartTooltipContent';
import type { ChartTooltipContentProps } from '@/components/ChartTooltip/components/ChartTooltipContent';
import { ChartTooltipHeader } from '@/components/ChartTooltip/components/ChartTooltipHeader';
import type { ChartTooltipHeaderProps } from '@/components/ChartTooltip/components/ChartTooltipHeader';
import { ChartTooltipIndicator } from '@/components/ChartTooltip/components/ChartTooltipIndicator';
import type { ChartTooltipIndicatorProps } from '@/components/ChartTooltip/components/ChartTooltipIndicator';
import { ChartTooltipItem } from '@/components/ChartTooltip/components/ChartTooltipItem';
import type { ChartTooltipItemProps } from '@/components/ChartTooltip/components/ChartTooltipItem';
import { ChartTooltipLabel } from '@/components/ChartTooltip/components/ChartTooltipLabel';
import type { ChartTooltipLabelProps } from '@/components/ChartTooltip/components/ChartTooltipLabel';
import { ChartTooltipValue } from '@/components/ChartTooltip/components/ChartTooltipValue';
import type { ChartTooltipValueProps } from '@/components/ChartTooltip/components/ChartTooltipValue';
import { TooltipVariant } from '@/components/Tooltip/enums/Tooltip.enums';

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