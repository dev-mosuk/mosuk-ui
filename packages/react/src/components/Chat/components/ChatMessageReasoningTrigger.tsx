'use client';

import { useChatReasoning } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatMessageReasoningTriggerProps =
  HTMLAttributes<HTMLButtonElement>;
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
