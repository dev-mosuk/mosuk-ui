'use client';

import { CHAT_APPROVAL_SKIP_LABEL } from '@/components/Chat/constants/Chat.constant';
import { Button } from '@/components/Button';
import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export type ChatApprovalSkipProps = ButtonHTMLAttributes<HTMLButtonElement>;
export function ChatApprovalSkip({
  className,
  children,
  onClick,
  ...rest
}: ChatApprovalSkipProps) {
  const { skip } = useChatApproval();

  return (
    <Button
      {...rest}
      type='button'
      variant={Button.ENUMS.Variant.Ghost}
      size={6}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          skip();
        }
      }}
      className={className}
    >
      {children ?? CHAT_APPROVAL_SKIP_LABEL}
    </Button>
  );
}
