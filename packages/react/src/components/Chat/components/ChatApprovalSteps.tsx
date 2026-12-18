'use client';

import { ChatApprovalStep } from '@/components/Chat/components/ChatApprovalStep';
import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatApprovalStepsProps = HTMLAttributes<HTMLDivElement>;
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
