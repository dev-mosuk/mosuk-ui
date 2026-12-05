'use client';

import { ChatApprovalStepProps } from '@/components/chat/.partials/components/approval-step/component.interface';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
