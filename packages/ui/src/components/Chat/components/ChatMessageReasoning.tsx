'use client';

import { ChatMessageReasoningContent } from '@/components/Chat/components/ChatMessageReasoningContent';
import { ChatMessageReasoningIndicator } from '@/components/Chat/components/ChatMessageReasoningIndicator';
import { ChatMessageReasoningLabel } from '@/components/Chat/components/ChatMessageReasoningLabel';
import { ChatMessageReasoningText } from '@/components/Chat/components/ChatMessageReasoningText';
import { ChatMessageReasoningTrigger } from '@/components/Chat/components/ChatMessageReasoningTrigger';
import { CHAT_REASONING_DEFAULT_STATUS } from '@/components/Chat/constants/Chat.constant';
import { ChatReasoningContext } from '@/components/Chat/contexts/ChatReasoning.context';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ChatReasoningStatus } from '@/components/Chat/enums/ChatMessageReasoning.enums';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatMessageReasoningProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  status?: ChatReasoningStatus | `${ChatReasoningStatus}`;
  duration?: ReactNode;
  text?: ReactNode;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  children?: ReactNode;
}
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
