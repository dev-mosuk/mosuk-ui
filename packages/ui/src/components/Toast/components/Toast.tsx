import {
  TOAST_ROOT_DEFAULT_IS_DISABLED,
  TOAST_ROOT_DEFAULT_IS_OPEN,
} from '@/components/Toast/constants/Toast.constant';
import styles from '@/components/Toast/styles/styles.module.css';
import { Toast as BaseUiToast } from '@base-ui/react/toast';
import classNames from 'classnames';
import React from 'react';
import type { ReactNode } from 'react';

type ToastRootOwnProps = {
  toast?: BaseUiToast.Root.Props['toast'];
  isOpen?: boolean;
  isDisabled?: boolean;
  children?: ReactNode;
  /** @deprecated Use `isOpen` */
  open?: never;
  /** @deprecated Use `isDisabled` */
  disabled?: never;
};

export type ToastProps = ToastRootOwnProps &
  Omit<BaseUiToast.Root.Props, 'toast' | 'open' | 'disabled' | 'children'>;

export function ToastRoot({
  toast,
  isOpen: _isOpen = TOAST_ROOT_DEFAULT_IS_OPEN,
  isDisabled = TOAST_ROOT_DEFAULT_IS_DISABLED,
  className,
  children,
  ...rest
}: ToastProps) {
  if (!toast) {
    return null;
  }

  return (
    <BaseUiToast.Root
      toast={toast}
      className={classNames(
        'mosuk-toast',
        'group/toast',
        styles.toast,
        className,
      )}
      aria-disabled={isDisabled || undefined}
      data-disabled={isDisabled || undefined}
      {...rest}
    >
      {children}
    </BaseUiToast.Root>
  );
}

