import { PopoverClose } from '@/components/Popover/components/PopoverClose';
import type { PopoverCloseProps } from '@/components/Popover/components/PopoverClose';
import { Popover as Component } from '@/components/Popover/components/Popover';
import type { PopoverProps as ComponentProps } from '@/components/Popover/components/Popover';
import { PopoverOpen } from '@/components/Popover/components/PopoverOpen';
import type { PopoverOpenProps } from '@/components/Popover/components/PopoverOpen';
import { PopoverOverviewPopup } from '@/components/Popover/components/PopoverOverviewPopup';
import type { PopoverOverviewPopupProps } from '@/components/Popover/components/PopoverOverviewPopup';
import { PopoverOverview } from '@/components/Popover/components/PopoverOverview';
import type { PopoverOverviewProps } from '@/components/Popover/components/PopoverOverview';
import { PopoverVariant } from '@/components/Popover/enums/Popover.enums';

export const Popover = Object.assign(Component, {
  Open: PopoverOpen,
  Close: PopoverClose,
  Overview: Object.assign(PopoverOverview, {
    Popup: PopoverOverviewPopup,
  }),
  ENUMS: {
    Variant: PopoverVariant,
  },
});

export namespace Popover {
  export type Props = ComponentProps;

  export namespace Open {
    export type Props<C = 'button'> = PopoverOpenProps<C>;
  }

  export namespace Close {
    export type Props<C = 'button'> = PopoverCloseProps<C>;
  }

  export namespace Overview {
    export type Props<C = 'div'> = PopoverOverviewProps<C>;

    export namespace Popup {
      export type Props<C = 'div'> = PopoverOverviewPopupProps<C>;
    }
  }
}