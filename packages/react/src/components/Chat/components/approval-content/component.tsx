import { ChatApprovalContentProps } from '@/components/Chat/components/approval-content/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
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
