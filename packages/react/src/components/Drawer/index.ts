import { DrawerClose } from '@/components/Drawer/components/close/component';
import { DrawerCloseProps } from '@/components/Drawer/components/close/component.interface';
import { Drawer as Component } from '@/components/Drawer/components/component';
import { DrawerProps as ComponentProps } from '@/components/Drawer/components/component.interface';
import { DrawerOpen } from '@/components/Drawer/components/open/component';
import { DrawerOpenProps } from '@/components/Drawer/components/open/component.interface';
import { DrawerViewportBackdrop } from '@/components/Drawer/components/viewport-backdrop/component';
import { DrawerViewportBackdropProps } from '@/components/Drawer/components/viewport-backdrop/component.interface';
import { DrawerViewportPopupBody } from '@/components/Drawer/components/viewport-popup-body/component';
import { DrawerViewportPopupBodyProps } from '@/components/Drawer/components/viewport-popup-body/component.interface';
import { DrawerViewportPopupFooter } from '@/components/Drawer/components/viewport-popup-footer/component';
import { DrawerViewportPopupFooterProps } from '@/components/Drawer/components/viewport-popup-footer/component.interface';
import { DrawerViewportPopupHandle } from '@/components/Drawer/components/viewport-popup-handle/component';
import { DrawerViewportPopupHandleProps } from '@/components/Drawer/components/viewport-popup-handle/component.interface';
import { DrawerViewportPopupHeader } from '@/components/Drawer/components/viewport-popup-header/component';
import { DrawerViewportPopupHeaderProps } from '@/components/Drawer/components/viewport-popup-header/component.interface';
import { DrawerViewportPopup } from '@/components/Drawer/components/viewport-popup/component';
import { DrawerViewportPopupProps } from '@/components/Drawer/components/viewport-popup/component.interface';
import { DrawerViewport } from '@/components/Drawer/components/viewport/component';
import { DrawerViewportProps } from '@/components/Drawer/components/viewport/component.interface';
import {
  DrawerDirection,
  DrawerVariant,
} from '@/components/Drawer/enums/component.enums';

export const Drawer = Object.assign(Component, {
  Open: DrawerOpen,
  Close: DrawerClose,
  Viewport: Object.assign(DrawerViewport, {
    Backdrop: DrawerViewportBackdrop,
    Popup: Object.assign(DrawerViewportPopup, {
      Handle: DrawerViewportPopupHandle,
      Header: DrawerViewportPopupHeader,
      Body: DrawerViewportPopupBody,
      Footer: DrawerViewportPopupFooter,
    }),
  }),
  ENUMS: {
    Direction: DrawerDirection,
    Variant: DrawerVariant,
  },
});

export namespace Drawer {
  export type Props = ComponentProps;

  export namespace Open {
    export type Props = DrawerOpenProps;
  }

  export namespace Close {
    export type Props<C = 'button'> = DrawerCloseProps<C>;
  }

  export namespace Viewport {
    export type Props = DrawerViewportProps;

    export namespace Backdrop {
      export type Props = DrawerViewportBackdropProps;
    }

    export namespace Popup {
      export type Props = DrawerViewportPopupProps;

      export namespace Handle {
        export type Props<C = 'div'> = DrawerViewportPopupHandleProps<C>;
      }

      export namespace Header {
        export type Props<C = 'div'> = DrawerViewportPopupHeaderProps<C>;
      }

      export namespace Body {
        export type Props<C = 'div'> = DrawerViewportPopupBodyProps<C>;
      }

      export namespace Footer {
        export type Props<C = 'div'> = DrawerViewportPopupFooterProps<C>;
      }
    }
  }
}
