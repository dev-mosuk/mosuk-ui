'use client';

import { CHAT_APPROVAL_DISMISS_LABEL } from '@/components/Chat/constants/Chat.constant';
import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { X } from 'lucide-react';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export type ChatApprovalDismissProps = ButtonHTMLAttributes<HTMLButtonElement>;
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
