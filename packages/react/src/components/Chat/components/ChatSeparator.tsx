import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatSeparatorProps = HTMLAttributes<HTMLDivElement>;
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
