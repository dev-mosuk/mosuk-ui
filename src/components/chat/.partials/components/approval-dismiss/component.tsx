'use client';

import { ChatApprovalDismissProps } from '@/components/chat/.partials/components/approval-dismiss/component.interface';
import { CHAT_APPROVAL_DISMISS_LABEL } from '@/components/chat/.partials/constants/component.constants';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import { X } from 'lucide-react';
import React from 'react';

export function ChatApprovalDismiss({
  className,
  children,
  onClick,
  ...rest
}: ChatApprovalDismissProps) {
  const { dismiss } = useChatApproval();

  return (
    <button
      {...rest}
      type='button'
      aria-label={CHAT_APPROVAL_DISMISS_LABEL}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          dismiss();
        }
      }}
      className={classNames(styles.approvalDismiss, className)}
    >
      {children ?? <X className='size-4' strokeWidth={1.75} aria-hidden />}
    </button>
  );
}
