import { DRAWER_DEFAULT_VARIANT } from '@/components/Drawer/constants/Drawer.constant';
import { DrawerDirection } from '@/components/Drawer/enums/Drawer.enums';
import { useDrawer } from '@/components/Drawer/hooks/useDrawer.hook';
import styles from '@/components/Drawer/styles/styles.module.css';
import { Drawer as BaseUiDrawer } from '@base-ui/react';
import classNames from 'classnames';
import React from 'react';

import type { DrawerVariant } from '@/components/Drawer/enums/Drawer.enums';

export type DrawerViewportPopupProps = Omit<
  BaseUiDrawer.Popup.Props,
  'color'
> & {
  variant?: DrawerVariant | `${DrawerVariant}`;
};

export function DrawerViewportPopup({
  variant = DRAWER_DEFAULT_VARIANT,
  ...rest
}: DrawerViewportPopupProps) {
  const { direction } = useDrawer();

  return (
    <BaseUiDrawer.Popup
      {...rest}
      data-variant={variant}
      data-direction={direction}
      {...(direction === DrawerDirection.Center
        ? { 'data-base-ui-swipe-ignore': '' }
        : undefined)}
      className={classNames(
        'mosuk-drawer-viewport-popup',
        styles.popup,
        rest?.className,
      )}
    >
      {rest?.children}
    </BaseUiDrawer.Popup>
  );
}
