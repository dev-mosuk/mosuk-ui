import { DialogViewportPopupBodyProps } from '@/components/Dialog/components/viewport-popup-body/component.interface';
import styles from '@/components/Dialog/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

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
