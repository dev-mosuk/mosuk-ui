'use client';

import styles from '@/components/TextEditor/styles/styles.module.css';
import type { TextEditorToolbarProps } from '@/components/TextEditor/types/TextEditor.types';
import classNames from 'classnames';
import React from 'react';

export function TextEditorToolbar({
  className,
  children,
  ...rest
}: TextEditorToolbarProps) {
  return (
    <div
      {...rest}
      className={classNames(styles.toolbar, className)}
      role='toolbar'
    >
      {children}
    </div>
  );
}
