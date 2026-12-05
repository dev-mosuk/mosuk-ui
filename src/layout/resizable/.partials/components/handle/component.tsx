'use client';

import { ResizableHandleProps } from '@/layout/resizable/.partials/components/handle/component.interface';
import { RESIZABLE_HANDLE_DEFAULT_IS_DISABLED } from '@/layout/resizable/.partials/constants/component.constants';
import styles from '@/layout/resizable/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import { Separator } from 'react-resizable-panels';

export function ResizableHandle({
  isDisabled = RESIZABLE_HANDLE_DEFAULT_IS_DISABLED,
  className,
  children,
  ...rest
}: ResizableHandleProps) {
  return (
    <Separator
      {...rest}
      disabled={isDisabled}
      className={classNames('mosuk-resizable-handle', styles.handle, className)}
    >
      {children}
    </Separator>
  );
}
