'use client';

import { Button } from '@/components/Button';
import { ChatApprovalSkipProps } from '@/components/Chat/components/approval-skip/component.interface';
import { CHAT_APPROVAL_SKIP_LABEL } from '@/components/Chat/constants/component.constants';
import { useChatApproval } from '@/components/Chat/hooks/part';
import React from 'react';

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
