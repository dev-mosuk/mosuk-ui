'use client';

import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatComposerChipProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
}
export function ChatComposerChip({
  children,
  className,
  ...rest
}: ChatComposerChipProps) {
  return (
    <span
      {...rest}
      className={classNames(
        'mosuk-chat-composer-chip',
        styles.chip,
        className,
      )}
    >
      {children}
    </span>
  );
}
