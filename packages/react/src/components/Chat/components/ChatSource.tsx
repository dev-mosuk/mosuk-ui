'use client';

import { ChatSourceIcon } from '@/components/Chat/components/ChatSourceIcon';
import { ChatSourcePreview } from '@/components/Chat/components/ChatSourcePreview';
import { ChatSourceTitle } from '@/components/Chat/components/ChatSourceTitle';
import { ChatSourceTrigger } from '@/components/Chat/components/ChatSourceTrigger';
import { CHAT_SOURCE_DEFAULT_ENABLE_PREVIEW } from '@/components/Chat/constants/Chat.constant';
import { ChatSourceContext } from '@/components/Chat/contexts/ChatSource.context';
import styles from '@/components/Chat/styles/styles.module.css';
import { Tooltip } from '@/components/Tooltip';
import classNames from 'classnames';
import React from 'react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface ChatSourceItem {
  href?: string;
  title?: string;
  description?: string;
  faviconUrl?: string;
}

export interface ChatSourceProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'title'
> {
  href?: string;
  title?: string;
  description?: string;
  faviconUrl?: string;
  enablePreview?: boolean;
  children?: ReactNode;
}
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
