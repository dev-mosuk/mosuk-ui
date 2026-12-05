'use client';

import { ChatToolApproval } from '@/components/chat/.partials/components/tool-approval/component';
import { ChatToolArgs } from '@/components/chat/.partials/components/tool-args/component';
import { ChatToolContent } from '@/components/chat/.partials/components/tool-content/component';
import { ChatToolError } from '@/components/chat/.partials/components/tool-error/component';
import { ChatToolResult } from '@/components/chat/.partials/components/tool-result/component';
import { ChatToolTrigger } from '@/components/chat/.partials/components/tool-trigger/component';
import { ChatToolState } from '@/components/chat/.partials/components/tool/component.enums';
import { ChatToolProps } from '@/components/chat/.partials/components/tool/component.interface';
import { CHAT_TOOL_DEFAULT_STATE } from '@/components/chat/.partials/constants/component.constants';
import { ChatToolContext } from '@/components/chat/.partials/contexts/tool-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useId, useState } from 'react';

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
