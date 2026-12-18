'use client';

import { ChatMessageReasoningIndicatorProps } from '@/components/Chat/components/message-reasoning-indicator/component.interface';
import { ChatReasoningStatus } from '@/components/Chat/components/message-reasoning/component.enums';
import { useChatReasoning } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { ChevronRight, LoaderCircle } from 'lucide-react';
import React from 'react';

export function ChatMessageReasoningIndicator({
  className,
  children,
  ...rest
}: ChatMessageReasoningIndicatorProps) {
  const { isOpen, status } = useChatReasoning();

  return (
    <span
      {...rest}
      className={classNames(styles.reasoningIndicator, className)}
    >
      {children ??
        (status === ChatReasoningStatus.Streaming ? (
          <LoaderCircle
            className={styles.spin}
            strokeWidth={1.75}
            aria-hidden
          />
        ) : (
          <ChevronRight
            data-open={isOpen ? 'true' : 'false'}
            className={styles.chevron}
            strokeWidth={1.75}
            aria-hidden
          />
        ))}
    </span>
  );
}
