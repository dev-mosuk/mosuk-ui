'use client';

import { ChatApprovalSkippedCountProps } from '@/components/Chat/components/approval-skipped-count/component.interface';
import { CHAT_APPROVAL_SKIPPED_LABEL } from '@/components/Chat/constants/component.constants';
import { useChatApproval } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
