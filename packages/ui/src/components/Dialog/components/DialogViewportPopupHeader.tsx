import styles from '@/components/Dialog/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

import type { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type DialogViewportPopupHeaderProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

export function DialogViewportPopupHeader<C = 'div'>({
  as,
  ...rest
}: DialogViewportPopupHeaderProps<C>) {
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      className={classNames(
        'mosuk-dialog-viewport-popup-header',
        styles.header,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
