'use client';

import { ChatApprovalTitleProps } from '@/components/Chat/components/approval-title/component.interface';
import { useChatApproval } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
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
