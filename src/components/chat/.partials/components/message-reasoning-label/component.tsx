'use client';

import { ChatMessageReasoningLabelProps } from '@/components/chat/.partials/components/message-reasoning-label/component.interface';
import { ChatReasoningStatus } from '@/components/chat/.partials/components/message-reasoning/component.enums';
import { ChatShimmer } from '@/components/chat/.partials/components/shimmer/component';
import {
  CHAT_REASONING_LABEL_COMPLETE,
  CHAT_REASONING_LABEL_DURATION,
  CHAT_REASONING_LABEL_ERROR,
  CHAT_REASONING_LABEL_STOPPED,
  CHAT_REASONING_LABEL_STREAMING,
} from '@/components/chat/.partials/constants/component.constants';
import { useChatReasoning } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
