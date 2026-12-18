'use client';

import { ChatApprovalStepCountProps } from '@/components/Chat/components/approval-step-count/component.interface';
import { useChatApproval } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalStepCount({
  className,
  children,
  ...rest
}: ChatApprovalStepCountProps) {
  const { index, questions } = useChatApproval();

  if (questions.length < 2) {
    return null;
  }

  return (
    <span {...rest} className={classNames(styles.approvalCount, className)}>
      {children ?? `${index + 1} / ${questions.length}`}
    </span>
  );
}
