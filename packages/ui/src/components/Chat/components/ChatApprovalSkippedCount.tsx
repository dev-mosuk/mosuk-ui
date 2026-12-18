'use client';

import { CHAT_APPROVAL_SKIPPED_LABEL } from '@/components/Chat/constants/Chat.constant';
import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatApprovalSkippedCountProps = HTMLAttributes<HTMLSpanElement>;
export function ChatApprovalSkippedCount({
  className,
  children,
  ...rest
}: ChatApprovalSkippedCountProps) {
  const { skippedCount } = useChatApproval();

  if (skippedCount < 1) {
    return null;
  }

  return (
    <span {...rest} className={classNames(styles.approvalCount, className)}>
      {children ?? `${CHAT_APPROVAL_SKIPPED_LABEL} ${skippedCount}`}
    </span>
  );
}
