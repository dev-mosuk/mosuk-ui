'use client';

import { ChatApprovalSkippedCountProps } from '@/components/chat/.partials/components/approval-skipped-count/component.interface';
import { CHAT_APPROVAL_SKIPPED_LABEL } from '@/components/chat/.partials/constants/component.constants';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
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
