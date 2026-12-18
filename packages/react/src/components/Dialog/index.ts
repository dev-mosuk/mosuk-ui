import { DialogClose } from '@/components/Dialog/components/DialogClose';
import type { DialogCloseProps } from '@/components/Dialog/components/DialogClose';
import { Dialog as Component } from '@/components/Dialog/components/Dialog';
import type { DialogProps as ComponentProps } from '@/components/Dialog/components/Dialog';
import { DialogOpen } from '@/components/Dialog/components/DialogOpen';
import type { DialogOpenProps } from '@/components/Dialog/components/DialogOpen';
import { DialogViewportBackdrop } from '@/components/Dialog/components/DialogViewportBackdrop';
import type { DialogViewportBackdropProps } from '@/components/Dialog/components/DialogViewportBackdrop';
import { DialogViewportPopupBody } from '@/components/Dialog/components/DialogViewportPopupBody';
import type { DialogViewportPopupBodyProps } from '@/components/Dialog/components/DialogViewportPopupBody';
import { DialogViewportPopupFooter } from '@/components/Dialog/components/DialogViewportPopupFooter';
import type { DialogViewportPopupFooterProps } from '@/components/Dialog/components/DialogViewportPopupFooter';
import { DialogViewportPopupHeader } from '@/components/Dialog/components/DialogViewportPopupHeader';
import type { DialogViewportPopupHeaderProps } from '@/components/Dialog/components/DialogViewportPopupHeader';
import { DialogViewportPopup } from '@/components/Dialog/components/DialogViewportPopup';
import type { DialogViewportPopupProps } from '@/components/Dialog/components/DialogViewportPopup';
import { DialogViewport } from '@/components/Dialog/components/DialogViewport';
import type { DialogViewportProps } from '@/components/Dialog/components/DialogViewport';
import { DialogVariant } from '@/components/Dialog/enums/Dialog.enums';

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