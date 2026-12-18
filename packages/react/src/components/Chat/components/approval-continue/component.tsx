'use client';

import { Button } from '@/components/Button';
import { ChatApprovalContinueProps } from '@/components/Chat/components/approval-continue/component.interface';
import { CHAT_APPROVAL_CONTINUE_LABEL } from '@/components/Chat/constants/component.constants';
import { useChatApproval } from '@/components/Chat/hooks/part';
import React from 'react';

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
