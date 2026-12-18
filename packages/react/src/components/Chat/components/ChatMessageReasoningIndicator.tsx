'use client';

import { ChatReasoningStatus } from '@/components/Chat/enums/ChatMessageReasoning.enums';
import { useChatReasoning } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { ChevronRight, LoaderCircle } from 'lucide-react';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatMessageReasoningIndicatorProps =
  HTMLAttributes<HTMLSpanElement>;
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
