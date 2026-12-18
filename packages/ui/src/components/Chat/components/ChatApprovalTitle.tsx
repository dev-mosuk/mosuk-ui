'use client';

import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatApprovalTitleProps = HTMLAttributes<HTMLDivElement>;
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
