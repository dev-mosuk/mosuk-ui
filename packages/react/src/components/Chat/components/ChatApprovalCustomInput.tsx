'use client';

import { CHAT_APPROVAL_CUSTOM_PLACEHOLDER } from '@/components/Chat/constants/Chat.constant';
import { useChatApproval } from '@/components/Chat/hooks/useChatPart.hook';
import { Textarea } from '@/components/Textarea';
import React from 'react';

export type ChatApprovalCustomInputProps = Omit<
  Textarea.Props,
  'value' | 'defaultValue' | 'onChange'
>;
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
