import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatApprovalContentProps = HTMLAttributes<HTMLDivElement>;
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
