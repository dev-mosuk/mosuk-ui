import styles from '@/components/Dialog/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

import type { ReactNode, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type DialogViewportPopupBodyProps<C = 'div'> = {
  as?: C;
  ref?: Ref<any>;
  className?: string;
  children?: ReactNode;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'children'>;

export function DialogViewportPopupBody<C = 'div'>({
  as,
  ...rest
}: DialogViewportPopupBodyProps<C>) {
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      className={classNames(
        'mosuk-dialog-viewport-popup-body',
        styles.body,
        rest?.className,
      )}
    >
      {rest?.children}
    </Component>
  );
}
