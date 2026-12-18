'use client';

import {
  CHAT_BRANCH_NEXT_LABEL,
  CHAT_BRANCH_PREVIOUS_LABEL,
} from '@/components/Chat/constants/Chat.constant';
import styles from '@/components/Chat/styles/styles.module.css';
import { Button } from '@/components/Button';
import classNames from 'classnames';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import type { HTMLAttributes } from 'react';

export interface ChatMessageBranchesProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange'
> {
  value: number;
  count: number;
  onChange?: (value: number) => void;
}
export function ChatMessageBranches({
  value,
  count,
  onChange,
  className,
  ...rest
}: ChatMessageBranchesProps) {
  if (count < 2) {
    return null;
  }

  const current = Math.min(Math.max(value, 0), count - 1);

  return (
    <div {...rest} className={classNames(styles.branches, className)}>
      <Button
        type='button'
        size={6}
        format={Button.ENUMS.Format.Icon}
        variant={Button.ENUMS.Variant.Ghost}
        aria-label={CHAT_BRANCH_PREVIOUS_LABEL}
        isDisabled={current <= 0}
        onClick={() => onChange?.(current - 1)}
      >
        <ChevronLeft className='size-4' strokeWidth={1.75} aria-hidden />
      </Button>
      <span>
        {current + 1} / {count}
      </span>
      <Button
        type='button'
        size={6}
        format={Button.ENUMS.Format.Icon}
        variant={Button.ENUMS.Variant.Ghost}
        aria-label={CHAT_BRANCH_NEXT_LABEL}
        isDisabled={current >= count - 1}
        onClick={() => onChange?.(current + 1)}
      >
        <ChevronRight className='size-4' strokeWidth={1.75} aria-hidden />
      </Button>
    </div>
  );
}
