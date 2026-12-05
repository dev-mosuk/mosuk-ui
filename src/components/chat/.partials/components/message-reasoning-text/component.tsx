import { ChatMessageReasoningTextProps } from '@/components/chat/.partials/components/message-reasoning-text/component.interface';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatMessageReasoningText({
  className,
  children,
  ...rest
}: ChatMessageReasoningTextProps) {
  return (
    <div {...rest} className={classNames(styles.reasoningText, className)}>
      {children}
    </div>
  );
}
