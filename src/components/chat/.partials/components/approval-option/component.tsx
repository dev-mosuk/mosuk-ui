'use client';

import { ChatApprovalOptionProps } from '@/components/chat/.partials/components/approval-option/component.interface';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatApprovalOptionButton({
  value,
  className,
  children,
  onClick,
  ...rest
}: ChatApprovalOptionProps) {
  const { question, selected, toggleOption } = useChatApproval();
  const option = question?.options?.find((item) => item.id === value);
  const isSelected = selected.includes(value);

  return (
    <button
      {...rest}
      type='button'
      aria-pressed={isSelected}
      data-selected={isSelected ? 'true' : 'false'}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          toggleOption(value);
        }
      }}
      className={classNames(styles.approvalOption, className)}
    >
      <span className={styles.approvalOptionMark} aria-hidden='true' />
      {children ?? option?.label ?? value}
    </button>
  );
}
