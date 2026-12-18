'use client';

import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatApprovalStepCountProps = HTMLAttributes<HTMLSpanElement>;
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
