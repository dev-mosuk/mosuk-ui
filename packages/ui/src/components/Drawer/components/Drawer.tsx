import type { DrawerDirection } from '@/components/Drawer/enums/Drawer.enums';
import {
  DRAWER_DEFAULT_DIRECTION,
  DRAWER_DIRECTION_TO_SWIPE,
} from '@/components/Drawer/constants/Drawer.constant';
import { DrawerProvider } from '@/components/Drawer/providers/Drawer.provider';
import { Drawer as BaseUiDrawer } from '@base-ui/react';
import React from 'react';

type DrawerOwnProps = {
  direction?: DrawerDirection | `${DrawerDirection}`;
  keepMounted?: boolean;
  container?: BaseUiDrawer.Portal.Props['container'];
  isOpen?: boolean;
  defaultOpen?: boolean;
  /** @deprecated Use `isOpen` */
  open?: never;
};

export type DrawerProps = DrawerOwnProps &
  Omit<
    BaseUiDrawer.Root.Props,
    'open' | 'defaultOpen' | 'disabled' | 'swipeDirection'
  >;

export function Drawer({
  isOpen,
  defaultOpen,
  direction = DRAWER_DEFAULT_DIRECTION,
  keepMounted,
  container,
  children,
  ...rest
}: DrawerProps) {
  return (
    <DrawerProvider
      direction={direction}
      keepMounted={keepMounted}
      container={container}
    >
      <BaseUiDrawer.Root
        {...rest}
        open={isOpen}
        defaultOpen={defaultOpen}
        swipeDirection={DRAWER_DIRECTION_TO_SWIPE[direction]}
      >
        {children}
      </BaseUiDrawer.Root>
    </DrawerProvider>
  );
}