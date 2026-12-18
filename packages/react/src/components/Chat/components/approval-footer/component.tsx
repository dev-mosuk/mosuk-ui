import { ChatApprovalFooterProps } from '@/components/Chat/components/approval-footer/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalFooter({
  className,
  children,
  ...rest
}: ChatApprovalFooterProps) {
  return (
    <div {...rest} className={classNames(styles.approvalFooter, className)}>
      {children}
    </div>
  );
}
