import { DrawerProps } from '@/components/Drawer/components/component.interface';
import {
  DRAWER_DEFAULT_DIRECTION,
  DRAWER_DIRECTION_TO_SWIPE,
} from '@/components/Drawer/constants/component.constants';
import { DrawerProvider } from '@/components/Drawer/providers/provider';
import { Drawer as BaseUiDrawer } from '@base-ui/react';
import React from 'react';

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
