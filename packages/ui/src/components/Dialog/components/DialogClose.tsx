import { Dialog as BaseUIDialog } from '@base-ui/react';
import classNames from 'classnames';
import React from 'react';

export interface DialogCloseProps extends BaseUIDialog.Close.Props {}

export function DialogClose({ ...rest }: DialogCloseProps) {
  return (
    <BaseUIDialog.Close
      {...rest}
      className={classNames('mosuk-dialog-close', rest?.className)}
    >
      {rest?.children}
    </BaseUIDialog.Close>
  );
}
