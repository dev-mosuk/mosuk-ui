'use client';

import { ChatComposerModelSearchProps } from '@/components/chat/.partials/components/composer-model-search/component.interface';
import { CHAT_MODEL_SEARCH_PLACEHOLDER } from '@/components/chat/.partials/constants/component.constants';
import { useChatModel } from '@/components/chat/.partials/hooks/part';
import { Input } from '@/components/input';
import React from 'react';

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
