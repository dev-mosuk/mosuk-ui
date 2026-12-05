'use client';

import { ChatComposerModelSearchProps } from '@/components/chat/.partials/components/composer-model-search/component.interface';
import { CHAT_MODEL_SEARCH_PLACEHOLDER } from '@/components/chat/.partials/constants/component.constants';
import { useChatModel } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatComposerModelSearch({
  className,
  ...rest
}: ChatComposerModelSearchProps) {
  const { query, setQuery } = useChatModel();

  return (
    <input
      {...rest}
      type='search'
      value={query}
      placeholder={rest.placeholder ?? CHAT_MODEL_SEARCH_PLACEHOLDER}
      onChange={(event) => setQuery(event.target.value)}
      className={classNames(styles.modelSearch, className)}
    />
  );
}
