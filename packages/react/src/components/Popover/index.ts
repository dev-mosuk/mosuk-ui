import { PopoverClose } from '@/components/Popover/components/close/component';
import { PopoverCloseProps } from '@/components/Popover/components/close/component.interface';
import { Popover as Component } from '@/components/Popover/components/component';
import { PopoverProps as ComponentProps } from '@/components/Popover/components/component.interface';
import { PopoverOpen } from '@/components/Popover/components/open/component';
import { PopoverOpenProps } from '@/components/Popover/components/open/component.interface';
import { PopoverOverviewPopup } from '@/components/Popover/components/overview-popup/component';
import { PopoverOverviewPopupProps } from '@/components/Popover/components/overview-popup/component.interface';
import { PopoverOverview } from '@/components/Popover/components/overview/component';
import { PopoverOverviewProps } from '@/components/Popover/components/overview/component.interface';
import { PopoverVariant } from '@/components/Popover/enums/component.enums';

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
