import { TooltipArrow } from '@/components/Tooltip/components/arrow/component';
import { TooltipArrowProps } from '@/components/Tooltip/components/arrow/component.interface';
import { Tooltip as Component } from '@/components/Tooltip/components/component';
import { TooltipProps } from '@/components/Tooltip/components/component.interface';
import { TooltipContent } from '@/components/Tooltip/components/content/component';
import { TooltipContentProps } from '@/components/Tooltip/components/content/component.interface';
import { TooltipOpen } from '@/components/Tooltip/components/open/component';
import { TooltipOpenProps } from '@/components/Tooltip/components/open/component.interface';
import { TooltipVariant } from '@/components/Tooltip/enums/component.enums';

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
