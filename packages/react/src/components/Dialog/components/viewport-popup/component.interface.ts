import type { DialogVariant } from '@/components/Dialog/enums/component.enums';
import { Dialog as BaseUIDialog } from '@base-ui/react';

export type DialogViewportPopupProps = Omit<
  BaseUIDialog.Popup.Props,
  'color'
> & {
  variant?: DialogVariant | `${DialogVariant}`;
};
