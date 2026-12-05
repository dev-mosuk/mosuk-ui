import { ChatApprovalHeaderProps } from '@/components/chat/.partials/components/approval-header/component.interface';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalHeader({
  className,
  children,
  ...rest
}: ChatApprovalHeaderProps) {
  return (
    <div {...rest} className={classNames(styles.approvalHeader, className)}>
      {children}
    </div>
  );
}
