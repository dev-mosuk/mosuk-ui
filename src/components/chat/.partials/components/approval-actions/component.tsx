import { ChatApprovalActionsProps } from '@/components/chat/.partials/components/approval-actions/component.interface';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalActions({
  className,
  children,
  ...rest
}: ChatApprovalActionsProps) {
  return (
    <div {...rest} className={classNames(styles.approvalActions, className)}>
      {children}
    </div>
  );
}
