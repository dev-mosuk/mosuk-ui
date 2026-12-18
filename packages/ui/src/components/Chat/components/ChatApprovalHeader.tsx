import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatApprovalHeaderProps = HTMLAttributes<HTMLDivElement>;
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
