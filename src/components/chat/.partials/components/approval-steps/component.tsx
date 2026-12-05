'use client';

import { ChatApprovalStep } from '@/components/chat/.partials/components/approval-step/component';
import { ChatApprovalStepsProps } from '@/components/chat/.partials/components/approval-steps/component.interface';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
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
