import { ChatApprovalFooterProps } from '@/components/chat/.partials/components/approval-footer/component.interface';
import styles from '@/components/chat/.partials/styles/styles.module.css';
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
