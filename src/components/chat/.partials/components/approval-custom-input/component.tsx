'use client';

import { ChatApprovalCustomInputProps } from '@/components/chat/.partials/components/approval-custom-input/component.interface';
import { CHAT_APPROVAL_CUSTOM_PLACEHOLDER } from '@/components/chat/.partials/constants/component.constants';
import { useChatApproval } from '@/components/chat/.partials/hooks/part';
import { Textarea } from '@/components/textarea';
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
