import { ChatApprovalHeaderProps } from '@/components/Chat/components/approval-header/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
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
