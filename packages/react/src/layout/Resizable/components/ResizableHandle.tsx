'use client';

import { RESIZABLE_HANDLE_DEFAULT_IS_DISABLED } from '@/layout/Resizable/constants/Resizable.constant';
import styles from '@/layout/Resizable/styles/styles.module.css';
import type { SeparatorProps } from 'react-resizable-panels';
import classNames from 'classnames';
import React from 'react';
import { Separator } from 'react-resizable-panels';

export type ResizableHandleProps = Omit<SeparatorProps, 'disabled'> & {
  isDisabled?: boolean;
};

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