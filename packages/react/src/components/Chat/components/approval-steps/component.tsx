'use client';

import { ChatApprovalStep } from '@/components/Chat/components/approval-step/component';
import { ChatApprovalStepsProps } from '@/components/Chat/components/approval-steps/component.interface';
import { useChatApproval } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalSteps({
  className,
  children,
  ...rest
}: ChatApprovalStepsProps) {
  const { questions } = useChatApproval();

  if (questions.length < 2) {
    return null;
  }

  return (
    <div {...rest} className={classNames(styles.approvalSteps, className)}>
      {children ??
        questions.map((item) => (
          <ChatApprovalStep key={item.id} id={item.id} />
        ))}
    </div>
  );
}
