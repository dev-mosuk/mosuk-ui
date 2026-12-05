'use client';

import { ChatApprovalSkipProps } from '@/components/chat/.partials/components/approval-skip/component.interface';
import { CHAT_APPROVAL_SKIP_LABEL } from '@/components/chat/.partials/constants/component.constants';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalSkip({
  className,
  children,
  onClick,
  ...rest
}: ChatApprovalSkipProps) {
  const { skip } = useChatApproval();

  return (
    <button
      {...rest}
      type='button'
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          skip();
        }
      }}
      className={classNames(styles.approvalSkip, className)}
    >
      {children ?? CHAT_APPROVAL_SKIP_LABEL}
    </button>
  );
}
