import { DrawerViewportPopupBodyProps } from '@/components/Drawer/components/viewport-popup-body/component.interface';
import styles from '@/components/Drawer/styles/styles.module.css';
import { Drawer as BaseUiDrawer } from '@base-ui/react';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function DrawerViewportPopupBody<C = 'div'>({
  as,
  ref,
  className,
  children,
  ...rest
}: DrawerViewportPopupBodyProps<C>) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <BaseUiDrawer.Content
      {...rest}
      className={classNames(
        'mosuk-drawer-viewport-popup-body',
        styles.body,
        className,
      )}
      render={<Component ref={ref} />}
    >
      {children}
    </BaseUiDrawer.Content>
  );
}
