'use client';

import { ChatMessageReasoningContent } from '@/components/chat/.partials/components/message-reasoning-content/component';
import { ChatMessageReasoningIndicator } from '@/components/chat/.partials/components/message-reasoning-indicator/component';
import { ChatMessageReasoningLabel } from '@/components/chat/.partials/components/message-reasoning-label/component';
import { ChatMessageReasoningText } from '@/components/chat/.partials/components/message-reasoning-text/component';
import { ChatMessageReasoningTrigger } from '@/components/chat/.partials/components/message-reasoning-trigger/component';
import { ChatReasoningStatus } from '@/components/chat/.partials/components/message-reasoning/component.enums';
import { ChatMessageReasoningProps } from '@/components/chat/.partials/components/message-reasoning/component.interface';
import { CHAT_REASONING_DEFAULT_STATUS } from '@/components/chat/.partials/constants/component.constants';
import { ChatReasoningContext } from '@/components/chat/.partials/contexts/reasoning-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';

export function ChatMessageReasoning({
  status = CHAT_REASONING_DEFAULT_STATUS,
  duration,
  text,
  isOpen: isOpenProp,
  defaultOpen,
  onOpenChange,
  children,
  className,
  ...rest
}: ChatMessageReasoningProps) {
  const contentId = useId();
  const isControlled = isOpenProp !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(
    () => defaultOpen ?? status === ChatReasoningStatus.Streaming,
  );
  const isOpen = isControlled ? isOpenProp : uncontrolledOpen;
  const userToggledRef = useRef(false);
  const previousStatusRef = useRef(status);

  const setOpen = useCallback(
    (next: boolean, source: 'user' | 'auto') => {
      if (source === 'user') {
        userToggledRef.current = true;
      }

      if (!isControlled) {
        setUncontrolledOpen(next);
      }

      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  useEffect(() => {
    const previous = previousStatusRef.current;
    previousStatusRef.current = status;

    if (userToggledRef.current) {
      return;
    }

    if (status === ChatReasoningStatus.Streaming && !isOpen) {
      setOpen(true, 'auto');

      return;
    }

    if (
      status === ChatReasoningStatus.Complete &&
      previous === ChatReasoningStatus.Streaming &&
      isOpen
    ) {
      setOpen(false, 'auto');
    }
  }, [isOpen, setOpen, status]);

  const setOpenUser = useCallback(
    (next: boolean) => {
      setOpen(next, 'user');
    },
    [setOpen],
  );

  return (
    <ChatReasoningContext.Provider
      value={{
        status,
        duration,
        isOpen,
        setOpen: setOpenUser,
        contentId,
      }}
    >
      <div
        {...rest}
        data-status={status}
        data-open={isOpen ? 'true' : 'false'}
        className={classNames(
          'mosuk-chat-reasoning',
          styles.reasoning,
          className,
        )}
      >
        {children ?? (
          <>
            <ChatMessageReasoningTrigger>
              <ChatMessageReasoningIndicator />
              <ChatMessageReasoningLabel />
            </ChatMessageReasoningTrigger>
            <ChatMessageReasoningContent>
              {text != null ? (
                <ChatMessageReasoningText>{text}</ChatMessageReasoningText>
              ) : null}
            </ChatMessageReasoningContent>
          </>
        )}
      </div>
    </ChatReasoningContext.Provider>
  );
}
