import { DialogClose } from '@/components/Dialog/components/close/component';
import { DialogCloseProps } from '@/components/Dialog/components/close/component.interface';
import { Dialog as Component } from '@/components/Dialog/components/component';
import { DialogProps as ComponentProps } from '@/components/Dialog/components/component.interface';
import { DialogOpen } from '@/components/Dialog/components/open/component';
import { DialogOpenProps } from '@/components/Dialog/components/open/component.interface';
import { DialogViewportBackdrop } from '@/components/Dialog/components/viewport-backdrop/component';
import { DialogViewportBackdropProps } from '@/components/Dialog/components/viewport-backdrop/component.interface';
import { DialogViewportPopupBody } from '@/components/Dialog/components/viewport-popup-body/component';
import { DialogViewportPopupBodyProps } from '@/components/Dialog/components/viewport-popup-body/component.interface';
import { DialogViewportPopupFooter } from '@/components/Dialog/components/viewport-popup-footer/component';
import { DialogViewportPopupFooterProps } from '@/components/Dialog/components/viewport-popup-footer/component.interface';
import { DialogViewportPopupHeader } from '@/components/Dialog/components/viewport-popup-header/component';
import { DialogViewportPopupHeaderProps } from '@/components/Dialog/components/viewport-popup-header/component.interface';
import { DialogViewportPopup } from '@/components/Dialog/components/viewport-popup/component';
import { DialogViewportPopupProps } from '@/components/Dialog/components/viewport-popup/component.interface';
import { DialogViewport } from '@/components/Dialog/components/viewport/component';
import { DialogViewportProps } from '@/components/Dialog/components/viewport/component.interface';
import { DialogVariant } from '@/components/Dialog/enums/component.enums';

export const Dialog = Object.assign(Component, {
  Open: DialogOpen,
  Close: DialogClose,
  Viewport: Object.assign(DialogViewport, {
    Backdrop: DialogViewportBackdrop,
    Popup: Object.assign(DialogViewportPopup, {
      Header: DialogViewportPopupHeader,
      Body: DialogViewportPopupBody,
      Footer: DialogViewportPopupFooter,
    }),
  }),
  ENUMS: {
    Variant: DialogVariant,
  },
});

export namespace Dialog {
  export type Props = ComponentProps;

  export namespace Open {
    export type Props = DialogOpenProps;
  }

  export namespace Close {
    export type Props = DialogCloseProps;
  }

  export namespace Viewport {
    export type Props = DialogViewportProps;

    export namespace Backdrop {
      export type Props = DialogViewportBackdropProps;
    }

    export namespace Popup {
      export type Props = DialogViewportPopupProps;

      export namespace Header {
        export type Props<C = 'div'> = DialogViewportPopupHeaderProps<C>;
      }

      export namespace Body {
        export type Props<C = 'div'> = DialogViewportPopupBodyProps<C>;
      }

      export namespace Footer {
        export type Props<C = 'div'> = DialogViewportPopupFooterProps<C>;
      }
    }
  }
}
