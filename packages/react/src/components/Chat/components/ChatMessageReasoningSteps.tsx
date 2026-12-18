import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatMessageReasoningStepsProps = HTMLAttributes<HTMLOListElement>;
export function ChatMessageReasoningSteps({
  className,
  children,
  ...rest
}: ChatMessageReasoningStepsProps) {
  return (
    <ol {...rest} className={classNames(styles.steps, className)}>
      {children}
    </ol>
  );
}
