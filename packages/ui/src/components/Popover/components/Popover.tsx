import { PopoverProvider } from '@/components/Popover/providers/Popover.provider';
import { Popover as BaseUIPopover } from '@base-ui/react/popover';
import React from 'react';

type PopoverOwnProps = {
  keepMounted?: boolean;
  container?: BaseUIPopover.Portal.Props['container'];
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onOpenChangeComplete?: (isOpen: boolean) => void;
  /** @deprecated Use `isOpen` */
  open?: never;
};

export type PopoverProps = PopoverOwnProps &
  Omit<
    BaseUIPopover.Root.Props,
    'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete'
  >;

export function Popover({
  isOpen,
  defaultOpen,
  keepMounted,
  container,
  onOpenChange,
  onOpenChangeComplete,
  children,
  ...rest
}: PopoverProps) {
  return (
    <PopoverProvider keepMounted={keepMounted} container={container}>
      <BaseUIPopover.Root
        {...rest}
        open={isOpen}
        defaultOpen={defaultOpen}
        onOpenChange={(open) => onOpenChange?.(open)}
        onOpenChangeComplete={
          onOpenChangeComplete
            ? (open) => onOpenChangeComplete(open)
            : undefined
        }
      >
        {children}
      </BaseUIPopover.Root>
    </PopoverProvider>
  );
}