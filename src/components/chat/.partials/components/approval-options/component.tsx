'use client';

import { ChatApprovalOptionButton } from '@/components/chat/.partials/components/approval-option/component';
import { ChatApprovalOptionsProps } from '@/components/chat/.partials/components/approval-options/component.interface';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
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
