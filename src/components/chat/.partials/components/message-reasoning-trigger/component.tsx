'use client';

import { ChatMessageReasoningTriggerProps } from '@/components/chat/.partials/components/message-reasoning-trigger/component.interface';
import { useChatReasoning } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatMessageReasoningTrigger({
  className,
  children,
  onClick,
  ...rest
}: ChatMessageReasoningTriggerProps) {
  const { isOpen, setOpen, contentId } = useChatReasoning();

  return (
    <button
      {...rest}
      type='button'
      aria-expanded={isOpen}
      aria-controls={contentId}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          setOpen(!isOpen);
        }
      }}
      className={classNames(styles.reasoningTrigger, className)}
    >
      {children}
    </button>
  );
}
