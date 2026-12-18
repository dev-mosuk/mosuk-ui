'use client';

import { ChatApprovalOptionButton } from '@/components/Chat/components/approval-option/component';
import { ChatApprovalOptionsProps } from '@/components/Chat/components/approval-options/component.interface';
import { useChatApproval } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalOptions({
  className,
  children,
  ...rest
}: ChatApprovalOptionsProps) {
  const { question } = useChatApproval();
  const options = question?.options ?? [];

  if (options.length === 0) {
    return null;
  }

  return (
    <div {...rest} className={classNames(styles.approvalOptions, className)}>
      {typeof children === 'function'
        ? options.map((option) => (
            <React.Fragment key={option.id}>{children(option)}</React.Fragment>
          ))
        : (children ??
          options.map((option) => (
            <ChatApprovalOptionButton key={option.id} value={option.id} />
          )))}
    </div>
  );
}
