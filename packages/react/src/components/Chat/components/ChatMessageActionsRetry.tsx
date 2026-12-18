'use client';

import { CHAT_ACTIONS_RETRY_LABEL } from '@/components/Chat/constants/Chat.constant';
import styles from '@/components/Chat/styles/styles.module.css';
import { Button } from '@/components/Button';
import { Tooltip } from '@/components/Tooltip';
import classNames from 'classnames';
import { RefreshCw } from 'lucide-react';
import React, { type MouseEvent } from 'react';
import type { ButtonHTMLAttributes } from 'react';

export interface ChatMessageActionsRetryProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  onRetry?: () => void;
}
export function ChatMessageActionsRetry({
  onRetry,
  className,
  onClick,
  ...rest
}: ChatMessageActionsRetryProps) {
  return (
    <Tooltip>
      <Tooltip.Open
        {...rest}
        as={Button}
        type='button'
        size={8}
        format={Button.ENUMS.Format.Icon}
        variant={Button.ENUMS.Variant.Ghost}
        press={Button.ENUMS.Press.None}
        aria-label={CHAT_ACTIONS_RETRY_LABEL}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);

          if (!event.defaultPrevented) {
            onRetry?.();
          }
        }}
        className={classNames(styles.action, className)}
      >
        <RefreshCw className='size-4' strokeWidth={1.75} aria-hidden />
      </Tooltip.Open>
      <Tooltip.Content>{CHAT_ACTIONS_RETRY_LABEL}</Tooltip.Content>
    </Tooltip>
  );
}
