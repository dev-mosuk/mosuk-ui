'use client';

import styles from '@/components/TextEditor/styles/styles.module.css';
import type { TextEditorToolbarGroupProps } from '@/components/TextEditor/types/TextEditor.types';
import classNames from 'classnames';
import React from 'react';

export function TextEditorToolbarGroup({
  className,
  children,
  ...rest
}: TextEditorToolbarGroupProps) {
  return (
    <div
      {...rest}
      className={classNames(styles.toolbarGroup, className)}
      role='group'
    >
      {children}
    </div>
  );
}
