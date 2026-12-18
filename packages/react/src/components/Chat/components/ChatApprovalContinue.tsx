'use client';

import { CHAT_APPROVAL_CONTINUE_LABEL } from '@/components/Chat/constants/Chat.constant';
import { Button } from '@/components/Button';
import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export type ChatApprovalContinueProps = ButtonHTMLAttributes<HTMLButtonElement>;
export function ChatApprovalContinue({
  className,
  children,
  onClick,
  ...rest
}: ChatApprovalContinueProps) {
  const { continue: next } = useChatApproval();

  return (
    <Button
      {...rest}
      type='button'
      variant={Button.ENUMS.Variant.Primary}
      size={6}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          next();
        }
      }}
      className={className}
    >
      {children ?? CHAT_APPROVAL_CONTINUE_LABEL}
    </Button>
  );
}
