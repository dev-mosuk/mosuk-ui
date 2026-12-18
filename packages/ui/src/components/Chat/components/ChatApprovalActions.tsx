import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatApprovalActionsProps = HTMLAttributes<HTMLDivElement>;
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
