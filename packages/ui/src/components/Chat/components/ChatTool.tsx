'use client';

import { ChatToolApproval } from '@/components/Chat/components/ChatToolApproval';
import { ChatToolArgs } from '@/components/Chat/components/ChatToolArgs';
import { ChatToolContent } from '@/components/Chat/components/ChatToolContent';
import { ChatToolError } from '@/components/Chat/components/ChatToolError';
import { ChatToolResult } from '@/components/Chat/components/ChatToolResult';
import { ChatToolTrigger } from '@/components/Chat/components/ChatToolTrigger';
import { CHAT_TOOL_DEFAULT_STATE } from '@/components/Chat/constants/Chat.constant';
import { ChatToolContext } from '@/components/Chat/contexts/ChatTool.context';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useId, useState } from 'react';
import { ChatToolState } from '@/components/Chat/enums/ChatTool.enums';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatToolProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  name: string;
  state?: ChatToolState | `${ChatToolState}`;
  input?: unknown;
  output?: unknown;
  argsText?: string;
  errorText?: string;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onApprove?: () => void;
  onReject?: () => void;
  children?: ReactNode;
}
export function ChatTool({
  name,
  state = CHAT_TOOL_DEFAULT_STATE,
  input,
  output,
  argsText,
  errorText,
  isOpen: isOpenProp,
  defaultOpen,
  onOpenChange,
  onApprove,
  onReject,
  className,
  children,
  ...rest
}: ChatToolProps) {
  const contentId = useId();
  const isControlled = isOpenProp !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(
    () =>
      defaultOpen ??
      (state === ChatToolState.InputStreaming ||
        state === ChatToolState.RequiresAction),
  );
  const isOpen = isControlled ? isOpenProp : uncontrolledOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }

      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  return (
    <ChatToolContext.Provider
      value={{
        name,
        state,
        input,
        output,
        argsText,
        errorText,
        isOpen,
        setOpen,
        onApprove,
        onReject,
        contentId,
      }}
    >
      <div
        {...rest}
        data-state={state}
        data-open={isOpen ? 'true' : 'false'}
        className={classNames('mosuk-chat-tool', styles.tool, className)}
      >
        {children ?? (
          <>
            <ChatToolTrigger />
            <ChatToolContent>
              <ChatToolArgs />
              <ChatToolResult />
              <ChatToolError />
              <ChatToolApproval />
            </ChatToolContent>
          </>
        )}
      </div>
    </ChatToolContext.Provider>
  );
}
