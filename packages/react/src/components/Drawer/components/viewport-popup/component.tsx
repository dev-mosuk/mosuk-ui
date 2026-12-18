import { DrawerViewportPopupProps } from '@/components/Drawer/components/viewport-popup/component.interface';
import { DRAWER_DEFAULT_VARIANT } from '@/components/Drawer/constants/component.constants';
import { DrawerDirection } from '@/components/Drawer/enums/component.enums';
import { useDrawer } from '@/components/Drawer/hooks/hook';
import styles from '@/components/Drawer/styles/styles.module.css';
import { Drawer as BaseUiDrawer } from '@base-ui/react';
import classNames from 'classnames';
import React from 'react';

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
