'use client';

import { ChatReasoningStatus } from '@/components/Chat/enums/ChatMessageReasoning.enums';
import { useChatReasoning } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { Check, Circle, LoaderCircle, Minus, X } from 'lucide-react';
import React from 'react';
import { ChatReasoningStepStatus } from '@/components/Chat/enums/ChatMessageReasoningStep.enums';
import { Card } from '@/components/Card';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatMessageReasoningStepProps extends Omit<
  HTMLAttributes<HTMLLIElement>,
  'title'
> {
  status?: ChatReasoningStepStatus | `${ChatReasoningStepStatus}`;
  title: ReactNode;
  description?: ReactNode;
}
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
