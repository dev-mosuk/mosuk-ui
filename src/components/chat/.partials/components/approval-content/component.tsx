import { ChatApprovalContentProps } from '@/components/chat/.partials/components/approval-content/component.interface';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalContent({
  className,
  children,
  ...rest
}: ChatApprovalContentProps) {
  return (
    <div {...rest} className={classNames(styles.approvalContent, className)}>
      {children}
    </div>
  );
}
