'use client';

import { ChatApprovalOptionButton } from '@/components/Chat/components/ChatApprovalOptionButton';
import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { ChatApprovalOption } from '@/components/Chat/components/ChatApproval';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatApprovalOptionsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  children?: ReactNode | ((option: ChatApprovalOption) => ReactNode);
}
export function ChatApprovalOptions({
  className,
  children,
  ...rest
}: ChatApprovalOptionsProps) {
  const { question } = useChatApproval();
  const options = question?.options ?? [];

  if (options.length === 0) {
    return null;
  }

  return (
    <div {...rest} className={classNames(styles.approvalOptions, className)}>
      {typeof children === 'function'
        ? options.map((option) => (
            <React.Fragment key={option.id}>{children(option)}</React.Fragment>
          ))
        : (children ??
          options.map((option) => (
            <ChatApprovalOptionButton key={option.id} value={option.id} />
          )))}
    </div>
  );
}
