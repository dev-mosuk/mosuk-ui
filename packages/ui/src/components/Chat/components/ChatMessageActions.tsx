import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatMessageActionsProps = HTMLAttributes<HTMLDivElement>;
export function ChatMessageActions({
  className,
  children,
  ...rest
}: ChatMessageActionsProps) {
  return (
    <div
      {...rest}
      role='group'
      className={classNames(styles.actions, className)}
    >
      {children}
    </div>
  );
}
