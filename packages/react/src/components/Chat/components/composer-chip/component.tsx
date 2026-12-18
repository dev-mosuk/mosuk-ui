'use client';

import { ChatComposerChipProps } from '@/components/Chat/components/composer-chip/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
