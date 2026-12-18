'use client';

import { Button } from '@/components/Button';
import { ChatToolApprovalProps } from '@/components/Chat/components/tool-approval/component.interface';
import { ChatToolState } from '@/components/Chat/components/tool/component.enums';
import {
  CHAT_TOOL_LABEL_APPROVE,
  CHAT_TOOL_LABEL_REJECT,
} from '@/components/Chat/constants/component.constants';
import { useChatTool } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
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
