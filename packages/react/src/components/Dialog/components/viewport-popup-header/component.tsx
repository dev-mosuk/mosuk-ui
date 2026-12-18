import { DialogViewportPopupHeaderProps } from '@/components/Dialog/components/viewport-popup-header/component.interface';
import styles from '@/components/Dialog/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType } from 'react';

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
