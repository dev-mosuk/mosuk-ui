'use client';

import { CHAT_MODEL_SEARCH_PLACEHOLDER } from '@/components/Chat/constants/Chat.constant';
import { useChatModel } from '@/components/Chat/hooks/useChatPart.hook';
import { Input } from '@/components/Input';
import React from 'react';

export type ChatComposerModelSearchProps = Omit<
  Input.Props,
  'value' | 'defaultValue' | 'onChange'
>;
export function ChatComposerModelSearch({
  className,
  ...rest
}: ChatComposerModelSearchProps) {
  const { query, setQuery } = useChatModel();

  return (
    <Input
      {...rest}
      type='search'
      value={query}
      variant={Input.ENUMS.Variant.Secondary}
      placeholder={rest.placeholder ?? CHAT_MODEL_SEARCH_PLACEHOLDER}
      onChange={(event) => setQuery(event.target.value)}
      className={className}
    />
  );
}
