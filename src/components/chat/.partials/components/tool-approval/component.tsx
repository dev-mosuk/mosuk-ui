'use client';

import { ChatToolApprovalProps } from '@/components/chat/.partials/components/tool-approval/component.interface';
import { ChatToolState } from '@/components/chat/.partials/components/tool/component.enums';
import {
  CHAT_TOOL_LABEL_APPROVE,
  CHAT_TOOL_LABEL_REJECT,
} from '@/components/chat/.partials/constants/component.constants';
import { useChatTool } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatToolApproval({
  className,
  children,
  ...rest
}: ChatToolApprovalProps) {
  const { state, onApprove, onReject } = useChatTool();

  if (state !== ChatToolState.RequiresAction) {
    return null;
  }

  return (
    <div {...rest} className={classNames(styles.toolApproval, className)}>
      {children ?? (
        <>
          <button type='button' onClick={() => onReject?.()}>
            {CHAT_TOOL_LABEL_REJECT}
          </button>
          <button type='button' onClick={() => onApprove?.()}>
            {CHAT_TOOL_LABEL_APPROVE}
          </button>
        </>
      )}
    </div>
  );
}
