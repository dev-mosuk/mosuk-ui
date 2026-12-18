import styles from '@/components/Drawer/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

import type { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type DrawerViewportPopupHeaderProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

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
