'use client';

import { ChatToolState } from '@/components/Chat/enums/ChatTool.enums';
import {
  CHAT_TOOL_LABEL_APPROVE,
  CHAT_TOOL_LABEL_REJECT,
} from '@/components/Chat/constants/Chat.constant';
import { useChatTool } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import { Button } from '@/components/Button';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatToolApprovalProps = HTMLAttributes<HTMLDivElement>;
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
          <Button
            type='button'
            variant={Button.ENUMS.Variant.Secondary}
            size={6}
            onClick={() => onReject?.()}
          >
            {CHAT_TOOL_LABEL_REJECT}
          </Button>
          <Button
            type='button'
            variant={Button.ENUMS.Variant.Primary}
            size={6}
            onClick={() => onApprove?.()}
          >
            {CHAT_TOOL_LABEL_APPROVE}
          </Button>
        </>
      )}
    </div>
  );
}
