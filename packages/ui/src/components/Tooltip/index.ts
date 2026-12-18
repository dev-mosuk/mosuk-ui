import { TooltipArrow } from '@/components/Tooltip/components/TooltipArrow';
import type { TooltipArrowProps } from '@/components/Tooltip/components/TooltipArrow';
import { Tooltip as Component } from '@/components/Tooltip/components/Tooltip';
import type { TooltipProps } from '@/components/Tooltip/components/Tooltip';
import { TooltipContent } from '@/components/Tooltip/components/TooltipContent';
import type { TooltipContentProps } from '@/components/Tooltip/components/TooltipContent';
import { TooltipOpen } from '@/components/Tooltip/components/TooltipOpen';
import type { TooltipOpenProps } from '@/components/Tooltip/components/TooltipOpen';
import { TooltipVariant } from '@/components/Tooltip/enums/Tooltip.enums';

export const Tooltip = Object.assign(Component, {
  Open: TooltipOpen,
  Content: Object.assign(TooltipContent, {
    Arrow: TooltipArrow,
  }),
  ENUMS: {
    Variant: TooltipVariant,
  },
});

export namespace Tooltip {
  export type Props = TooltipProps;

  export namespace Open {
    export type Props<C = 'button'> = TooltipOpenProps<C>;
  }

  export namespace Content {
    export type Props<C = 'div'> = TooltipContentProps<C>;

    export namespace Arrow {
      export type Props<C = 'div'> = TooltipArrowProps<C>;
    }
  }
}