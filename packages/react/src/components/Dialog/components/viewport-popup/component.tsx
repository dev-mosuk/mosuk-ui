import { DialogViewportPopupProps } from '@/components/Dialog/components/viewport-popup/component.interface';
import { DIALOG_DEFAULT_VARIANT } from '@/components/Dialog/constants/component.constants';
import styles from '@/components/Dialog/styles/styles.module.css';
import { Dialog as BaseUIDialog } from '@base-ui/react';
import classNames from 'classnames';
import React from 'react';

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
