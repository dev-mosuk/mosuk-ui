import styles from '@/components/Drawer/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

import type { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type DrawerViewportPopupFooterProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

export function DrawerViewportPopupFooter<C = 'div'>({
  as,
  ...rest
}: DrawerViewportPopupFooterProps<C>) {
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      className={classNames(
        'mosuk-drawer-viewport-popup-footer',
        styles.footer,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
