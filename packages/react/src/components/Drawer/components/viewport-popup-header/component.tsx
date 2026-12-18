import { DrawerViewportPopupHeaderProps } from '@/components/Drawer/components/viewport-popup-header/component.interface';
import styles from '@/components/Drawer/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

export function DrawerViewportPopupHeader<C = 'div'>({
  as,
  ...rest
}: DrawerViewportPopupHeaderProps<C>) {
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      className={classNames(
        'mosuk-drawer-viewport-popup-header',
        styles.header,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
