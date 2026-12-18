import styles from '@/components/Drawer/styles/styles.module.css';
import classNames from 'classnames';
import React, { ElementType } from 'react';

import { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type DrawerViewportPopupHandleProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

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
