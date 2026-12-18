import { DrawerClose } from '@/components/Drawer/components/DrawerClose';
import type { DrawerCloseProps } from '@/components/Drawer/components/DrawerClose';
import { Drawer as Component } from '@/components/Drawer/components/Drawer';
import type { DrawerProps as ComponentProps } from '@/components/Drawer/components/Drawer';
import { DrawerOpen } from '@/components/Drawer/components/DrawerOpen';
import type { DrawerOpenProps } from '@/components/Drawer/components/DrawerOpen';
import { DrawerViewportBackdrop } from '@/components/Drawer/components/DrawerViewportBackdrop';
import type { DrawerViewportBackdropProps } from '@/components/Drawer/components/DrawerViewportBackdrop';
import { DrawerViewportPopupBody } from '@/components/Drawer/components/DrawerViewportPopupBody';
import type { DrawerViewportPopupBodyProps } from '@/components/Drawer/components/DrawerViewportPopupBody';
import { DrawerViewportPopupFooter } from '@/components/Drawer/components/DrawerViewportPopupFooter';
import type { DrawerViewportPopupFooterProps } from '@/components/Drawer/components/DrawerViewportPopupFooter';
import { DrawerViewportPopupHandle } from '@/components/Drawer/components/DrawerViewportPopupHandle';
import type { DrawerViewportPopupHandleProps } from '@/components/Drawer/components/DrawerViewportPopupHandle';
import { DrawerViewportPopupHeader } from '@/components/Drawer/components/DrawerViewportPopupHeader';
import type { DrawerViewportPopupHeaderProps } from '@/components/Drawer/components/DrawerViewportPopupHeader';
import { DrawerViewportPopup } from '@/components/Drawer/components/DrawerViewportPopup';
import type { DrawerViewportPopupProps } from '@/components/Drawer/components/DrawerViewportPopup';
import { DrawerViewport } from '@/components/Drawer/components/DrawerViewport';
import type { DrawerViewportProps } from '@/components/Drawer/components/DrawerViewport';
import {
  DrawerDirection,
  DrawerVariant,
} from '@/components/Drawer/enums/Drawer.enums';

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