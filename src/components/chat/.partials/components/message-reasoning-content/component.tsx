'use client';

import { ChatMessageReasoningContentProps } from '@/components/chat/.partials/components/message-reasoning-content/component.interface';
import { ChatReasoningStatus } from '@/components/chat/.partials/components/message-reasoning/component.enums';
import { useChatReasoning } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { ScrollShadow } from '@/components/scroll-shadow';
import classNames from 'classnames';
import React, { useLayoutEffect, useRef } from 'react';

const PIN_THRESHOLD = 24;

export function ChatMessageReasoningContent({
  className,
  children,
  onScroll,
  ...rest
}: ChatMessageReasoningContentProps) {
  const { isOpen, status, contentId } = useChatReasoning();
  const ref = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef(true);

  useLayoutEffect(() => {
    const element = ref.current;

    if (
      !element ||
      !isOpen ||
      status !== ChatReasoningStatus.Streaming ||
      !pinnedRef.current
    ) {
      return;
    }

    element.scrollTop = element.scrollHeight;
  });

  return (
    <ScrollShadow
      {...rest}
      ref={ref}
      id={contentId}
      hidden={!isOpen}
      orientation='vertical'
      onScroll={(event) => {
        onScroll?.(event);

        const element = ref.current;

        if (!element) {
          return;
        }

        const distance =
          element.scrollHeight - element.scrollTop - element.clientHeight;
        pinnedRef.current = distance <= PIN_THRESHOLD;
      }}
      className={classNames(styles.reasoningContent, className)}
    >
      {children}
    </ScrollShadow>
  );
}
