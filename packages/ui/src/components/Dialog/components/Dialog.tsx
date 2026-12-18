import { DialogProvider } from '@/components/Dialog/providers/Dialog.provider';
import { Dialog as BaseUIDialog } from '@base-ui/react';
import React from 'react';

type DialogOwnProps = {
  keepMounted?: boolean;
  container?: BaseUIDialog.Portal.Props['container'];
  isOpen?: boolean;
  defaultOpen?: boolean;
  /** @deprecated Use `isOpen` */
  open?: never;
};

export type DialogProps = DialogOwnProps &
  Omit<BaseUIDialog.Root.Props, 'open' | 'defaultOpen' | 'disabled'>;

export function Dialog({
  isOpen,
  defaultOpen,
  keepMounted,
  container,
  children,
  ...rest
}: DialogProps) {
  return (
    <DialogProvider keepMounted={keepMounted} container={container}>
      <BaseUIDialog.Root {...rest} open={isOpen} defaultOpen={defaultOpen}>
        {children}
      </BaseUIDialog.Root>
    </DialogProvider>
  );
}
