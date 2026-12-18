'use client';

import { ContextMenuProvider } from '@/components/ContextMenu/providers/ContextMenu.provider';
import { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import React from 'react';

type ContextMenuOwnProps = {
  keepMounted?: boolean;
  container?: BaseUIContextMenu.Portal.Props['container'];
  isOpen?: boolean;
  defaultOpen?: boolean;
  isDisabled?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onOpenChangeComplete?: (isOpen: boolean) => void;
  /** @deprecated Use `isOpen` */
  open?: never;
  /** @deprecated Use `isDisabled` */
  disabled?: never;
};

export type ContextMenuProps = ContextMenuOwnProps &
  Omit<
    BaseUIContextMenu.Root.Props,
    'open' | 'defaultOpen' | 'disabled' | 'onOpenChange' | 'onOpenChangeComplete'
  >;

export function ContextMenu({
  isOpen,
  defaultOpen,
  isDisabled,
  keepMounted,
  container,
  onOpenChange,
  onOpenChangeComplete,
  children,
  ...rest
}: ContextMenuProps) {
  return (
    <ContextMenuProvider keepMounted={keepMounted} container={container}>
      <BaseUIContextMenu.Root
        {...rest}
        open={isOpen}
        defaultOpen={defaultOpen}
        disabled={isDisabled}
        onOpenChange={(open) => onOpenChange?.(open)}
        onOpenChangeComplete={
          onOpenChangeComplete
            ? (open) => onOpenChangeComplete(open)
            : undefined
        }
      >
        {children}
      </BaseUIContextMenu.Root>
    </ContextMenuProvider>
  );
}