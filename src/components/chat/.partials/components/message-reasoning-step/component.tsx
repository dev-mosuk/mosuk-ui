'use client';

import { Card } from '@/components/card';
import { ChatReasoningStepStatus } from '@/components/chat/.partials/components/message-reasoning-step/component.enums';
import { ChatMessageReasoningStepProps } from '@/components/chat/.partials/components/message-reasoning-step/component.interface';
import { ChatReasoningStatus } from '@/components/chat/.partials/components/message-reasoning/component.enums';
import { useChatReasoning } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import { Check, Circle, LoaderCircle, Minus, X } from 'lucide-react';
import React from 'react';

type DisplayStatus =
  | ChatReasoningStepStatus
  | `${ChatReasoningStepStatus}`
  | 'interrupted'
  | 'neutral'
  | 'hidden';

function displayStatus(
  status: ChatMessageReasoningStepProps['status'],
  parent: ChatReasoningStatus | `${ChatReasoningStatus}`,
): DisplayStatus {
  const interrupted =
    parent === ChatReasoningStatus.Stopped ||
    parent === ChatReasoningStatus.Error;

  if (!status) {
    return 'neutral';
  }

  if (interrupted && status === ChatReasoningStepStatus.Pending) {
    return 'hidden';
  }

  if (interrupted && status === ChatReasoningStepStatus.Active) {
    return 'interrupted';
  }

  return status;
}

export function ChatMessageReasoningStep({
  status,
  title,
  description,
  className,
  children,
  ...rest
}: ChatMessageReasoningStepProps) {
  const { status: parentStatus } = useChatReasoning();
  const display = displayStatus(status, parentStatus);

  if (display === 'hidden') {
    return null;
  }

  const current = display === ChatReasoningStepStatus.Active;

  return (
    <Card
      {...rest}
      as='li'
      variant={Card.ENUMS.Variant.Secondary}
      press={Card.ENUMS.Press.None}
      data-status={display}
      aria-current={current ? 'step' : undefined}
      className={classNames(styles.step, className)}
    >
      <span className={styles.stepMark} aria-hidden>
        {display === ChatReasoningStepStatus.Complete ? (
          <Check strokeWidth={1.75} />
        ) : null}
        {display === ChatReasoningStepStatus.Active ? (
          <LoaderCircle className={styles.spin} strokeWidth={1.75} />
        ) : null}
        {display === ChatReasoningStepStatus.Pending ? (
          <Circle strokeWidth={1.75} />
        ) : null}
        {display === ChatReasoningStepStatus.Error ? (
          <X strokeWidth={1.75} />
        ) : null}
        {display === 'interrupted' ? <Minus strokeWidth={1.75} /> : null}
        {display === 'neutral' ? <Circle strokeWidth={1.75} /> : null}
      </span>
      <span className={styles.srOnly}>
        {display === 'neutral' ? 'step' : display}
      </span>
      <div className={styles.stepBody}>
        <div className={styles.stepTitle}>{title}</div>
        {description != null ? (
          <div className={styles.stepDescription}>{description}</div>
        ) : null}
        {children}
      </div>
    </Card>
  );
}
