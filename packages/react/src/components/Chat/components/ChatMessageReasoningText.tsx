import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatMessageReasoningTextProps = HTMLAttributes<HTMLDivElement>;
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
