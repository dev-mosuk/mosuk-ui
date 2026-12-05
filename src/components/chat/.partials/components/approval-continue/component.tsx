'use client';

import { ChatApprovalContinueProps } from '@/components/chat/.partials/components/approval-continue/component.interface';
import { CHAT_APPROVAL_CONTINUE_LABEL } from '@/components/chat/.partials/constants/component.constants';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalContinue({
  className,
  children,
  onClick,
  ...rest
}: ChatApprovalContinueProps) {
  const { continue: next } = useChatApproval();

  return (
    <button
      {...rest}
      type='button'
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          next();
        }
      }}
      className={classNames(styles.approvalContinue, className)}
    >
      {children ?? CHAT_APPROVAL_CONTINUE_LABEL}
    </button>
  );
}
