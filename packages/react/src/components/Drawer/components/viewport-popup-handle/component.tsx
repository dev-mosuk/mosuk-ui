import { DrawerViewportPopupHandleProps } from '@/components/Drawer/components/viewport-popup-handle/component.interface';
import styles from '@/components/Drawer/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';

export function DrawerViewportPopupHandle<C = 'div'>({
  as,
  ...rest
}: DrawerViewportPopupHandleProps<C>) {
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      className={classNames(
        'mosuk-drawer-viewport-popup-handle',
        styles.handle,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
