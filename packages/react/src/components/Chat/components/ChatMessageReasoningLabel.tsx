'use client';

import { ChatReasoningStatus } from '@/components/Chat/enums/ChatMessageReasoning.enums';
import { ChatShimmer } from '@/components/Chat/components/ChatShimmer';
import {
  CHAT_REASONING_LABEL_COMPLETE,
  CHAT_REASONING_LABEL_DURATION,
  CHAT_REASONING_LABEL_ERROR,
  CHAT_REASONING_LABEL_STOPPED,
  CHAT_REASONING_LABEL_STREAMING,
} from '@/components/Chat/constants/Chat.constant';
import { useChatReasoning } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatMessageReasoningLabelProps = HTMLAttributes<HTMLSpanElement>;
export function ChatMessageReasoningLabel({
  className,
  children,
  ...rest
}: ChatMessageReasoningLabelProps) {
  const { status, duration } = useChatReasoning();

  let label = children;

  if (label == null) {
    if (status === ChatReasoningStatus.Streaming) {
      label = <ChatShimmer>{CHAT_REASONING_LABEL_STREAMING}</ChatShimmer>;
    } else if (status === ChatReasoningStatus.Stopped) {
      label = CHAT_REASONING_LABEL_STOPPED;
    } else if (status === ChatReasoningStatus.Error) {
      label = CHAT_REASONING_LABEL_ERROR;
    } else if (duration != null) {
      label = `${CHAT_REASONING_LABEL_DURATION} ${duration}`;
    } else {
      label = CHAT_REASONING_LABEL_COMPLETE;
    }
  }

  return (
    <span {...rest} className={classNames(styles.reasoningLabel, className)}>
      {label}
    </span>
  );
}
