'use client';

import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export interface ChatApprovalOptionProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value'
> {
  value: string;
}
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
