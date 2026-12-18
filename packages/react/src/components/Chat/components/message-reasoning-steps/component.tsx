import { ChatMessageReasoningStepsProps } from '@/components/Chat/components/message-reasoning-steps/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
