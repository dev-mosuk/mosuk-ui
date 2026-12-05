'use client';

import { ChatApprovalTitleProps } from '@/components/chat/.partials/components/approval-title/component.interface';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalTitle({
  className,
  children,
  ...rest
}: ChatApprovalTitleProps) {
  const { question } = useChatApproval();

  return (
    <div {...rest} className={classNames(styles.approvalTitle, className)}>
      {children ?? question?.title}
    </div>
  );
}
