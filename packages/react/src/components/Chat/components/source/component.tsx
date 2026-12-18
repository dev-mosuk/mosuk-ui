'use client';

import { ChatSourceIcon } from '@/components/Chat/components/source-icon/component';
import { ChatSourcePreview } from '@/components/Chat/components/source-preview/component';
import { ChatSourceTitle } from '@/components/Chat/components/source-title/component';
import { ChatSourceTrigger } from '@/components/Chat/components/source-trigger/component';
import { ChatSourceProps } from '@/components/Chat/components/source/component.interface';
import { CHAT_SOURCE_DEFAULT_ENABLE_PREVIEW } from '@/components/Chat/constants/component.constants';
import { ChatSourceContext } from '@/components/Chat/contexts/source-context';
import styles from '@/components/Chat/styles/styles.module.css';
import { Tooltip } from '@/components/Tooltip';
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
