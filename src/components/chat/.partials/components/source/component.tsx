'use client';

import { ChatSourceIcon } from '@/components/chat/.partials/components/source-icon/component';
import { ChatSourcePreview } from '@/components/chat/.partials/components/source-preview/component';
import { ChatSourceTitle } from '@/components/chat/.partials/components/source-title/component';
import { ChatSourceTrigger } from '@/components/chat/.partials/components/source-trigger/component';
import { ChatSourceProps } from '@/components/chat/.partials/components/source/component.interface';
import { CHAT_SOURCE_DEFAULT_ENABLE_PREVIEW } from '@/components/chat/.partials/constants/component.constants';
import { ChatSourceContext } from '@/components/chat/.partials/contexts/source-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { Tooltip } from '@/components/tooltip';
import classNames from 'classnames';
import React from 'react';

export function ChatSource({
  href,
  title,
  description,
  faviconUrl,
  enablePreview = CHAT_SOURCE_DEFAULT_ENABLE_PREVIEW,
  className,
  children,
  ...rest
}: ChatSourceProps) {
  const isPreview = enablePreview && Boolean(title || description);
  const trigger = children ?? (
    <ChatSourceTrigger {...rest}>
      <ChatSourceIcon />
      <ChatSourceTitle />
    </ChatSourceTrigger>
  );

  return (
    <ChatSourceContext.Provider
      value={{ href, title, description, faviconUrl, isPreview }}
    >
      <span
        className={classNames('mosuk-chat-source', styles.source, className)}
      >
        {isPreview ? (
          <Tooltip>
            {trigger}
            <Tooltip.Content side='top'>
              <ChatSourcePreview />
            </Tooltip.Content>
          </Tooltip>
        ) : (
          trigger
        )}
      </span>
    </ChatSourceContext.Provider>
  );
}
