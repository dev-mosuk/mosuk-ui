import { DIALOG_DEFAULT_VARIANT } from '@/components/Dialog/constants/Dialog.constant';
import styles from '@/components/Dialog/styles/styles.module.css';
import { Dialog as BaseUIDialog } from '@base-ui/react';
import classNames from 'classnames';
import React from 'react';

import type { DialogVariant } from '@/components/Dialog/enums/Dialog.enums';

export type DialogViewportPopupProps = Omit<
  BaseUIDialog.Popup.Props,
  'color'
> & {
  variant?: DialogVariant | `${DialogVariant}`;
};

export function DialogViewportPopup({
  variant = DIALOG_DEFAULT_VARIANT,
  ...rest
}: DialogViewportPopupProps) {
  return (
    <BaseUIDialog.Popup
      {...rest}
      data-variant={variant}
      className={classNames(
        'mosuk-dialog-viewport-popup',
        styles.popup,
        rest?.className,
      )}
    >
      {rest?.children}
    </BaseUIDialog.Popup>
  );
}
