import {
  DrawerDirection,
  DrawerVariant,
} from '@/components/Drawer/enums/Drawer.enums';
import type { Drawer as BaseUiDrawer } from '@base-ui/react';

type DrawerSwipeDirection = NonNullable<
  BaseUiDrawer.Root.Props['swipeDirection']
>;

export const DRAWER_DEFAULT_DIRECTION = DrawerDirection.Bottom;
export const DRAWER_DEFAULT_VARIANT = DrawerVariant.Primary;

export const DRAWER_DIRECTION_TO_SWIPE: Record<
  DrawerDirection,
  DrawerSwipeDirection
> = {
  [DrawerDirection.Top]: 'up',
  [DrawerDirection.Bottom]: 'down',
  [DrawerDirection.Left]: 'left',
  [DrawerDirection.Right]: 'right',
  [DrawerDirection.Center]: 'down',
};
