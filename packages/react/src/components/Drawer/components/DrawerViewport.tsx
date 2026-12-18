import { useDrawer } from '@/components/Drawer/hooks/useDrawer.hook';
import styles from '@/components/Drawer/styles/styles.module.css';
import { Drawer as BaseUiDrawer } from '@base-ui/react';
import classNames from 'classnames';
import React from 'react';

export interface DrawerViewportProps extends BaseUiDrawer.Viewport.Props {}

export function DrawerViewport({ ...rest }: DrawerViewportProps) {
  const { keepMounted, container } = useDrawer();

  return (
    <BaseUiDrawer.Portal
      keepMounted={keepMounted}
      container={container}
      className={classNames(
        'mosuk-drawer',
        'group/drawer',
        styles.portal,
      )}
    >
      <BaseUiDrawer.Viewport
        {...rest}
        className={classNames(
          'mosuk-drawer-viewport',
          styles.viewport,
          rest?.className,
        )}
      >
        {rest?.children}
      </BaseUiDrawer.Viewport>
    </BaseUiDrawer.Portal>
  );
}
