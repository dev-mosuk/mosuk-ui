'use client';

import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export interface ChatApprovalStepProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'id'
> {
  id: string;
}
export function ChatApprovalStep({
  id,
  className,
  onClick,
  ...rest
}: ChatApprovalStepProps) {
  const { questions, index, goTo } = useChatApproval();
  const stepIndex = questions.findIndex((item) => item.id === id);
  const isCurrent = stepIndex === index;

  return (
    <button
      {...rest}
      type='button'
      aria-current={isCurrent ? 'step' : undefined}
      data-current={isCurrent ? 'true' : 'false'}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          goTo(stepIndex);
        }
      }}
      className={classNames(styles.approvalStep, className)}
    />
  );
}
