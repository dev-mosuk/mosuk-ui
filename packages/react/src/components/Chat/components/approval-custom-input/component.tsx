'use client';

import { ChatApprovalCustomInputProps } from '@/components/Chat/components/approval-custom-input/component.interface';
import { CHAT_APPROVAL_CUSTOM_PLACEHOLDER } from '@/components/Chat/constants/component.constants';
import { useChatApproval } from '@/components/Chat/hooks/part';
import { Textarea } from '@/components/Textarea';
import React from 'react';

export function ChatApprovalCustomInput({
  className,
  ...rest
}: ChatApprovalCustomInputProps) {
  const { custom, setCustom } = useChatApproval();

  return (
    <Textarea
      {...rest}
      value={custom}
      isAutoSize
      minRows={1}
      variant={Textarea.ENUMS.Variant.Secondary}
      placeholder={rest.placeholder ?? CHAT_APPROVAL_CUSTOM_PLACEHOLDER}
      onChange={(event) => setCustom(event.target.value)}
      className={className}
    />
  );
}
