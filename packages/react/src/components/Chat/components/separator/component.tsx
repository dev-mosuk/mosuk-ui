import { ChatSeparatorProps } from '@/components/Chat/components/separator/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatSeparator({ ...rest }: ChatSeparatorProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-chat-separator',
        styles.separator,
        rest?.className,
      )}
    >
      <span className={styles.label}>{rest?.children}</span>
    </div>
  );
}
