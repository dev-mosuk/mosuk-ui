import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatApprovalFooterProps = HTMLAttributes<HTMLDivElement>;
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
