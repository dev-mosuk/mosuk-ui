import { ChatMessageActionsProps } from '@/components/Chat/components/message-actions/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
