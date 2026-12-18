'use client';

import { ChatSource } from '@/components/Chat/components/ChatSource';
import {
  CHAT_SOURCES_LESS_LABEL,
  CHAT_SOURCES_MORE_LABEL,
} from '@/components/Chat/constants/Chat.constant';
import { useChatSources } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export interface ChatSourcesListProps extends HTMLAttributes<HTMLDivElement> {
  maxVisible?: number;
}
export function ChatSourcesList({
  maxVisible: maxVisibleProp,
  className,
  children,
  ...rest
}: ChatSourcesListProps) {
  const {
    sources,
    maxVisible: maxVisibleContext,
    isExpanded,
    setExpanded,
  } = useChatSources();
  const maxVisible = maxVisibleProp ?? maxVisibleContext;
  const visible =
    isExpanded || maxVisible <= 0 ? sources : sources.slice(0, maxVisible);
  const hiddenCount = Math.max(sources.length - maxVisible, 0);

  return (
    <div {...rest} className={classNames(styles.sourcesList, className)}>
      {children ??
        visible.map((source, index) => (
          <ChatSource
            key={`${source.href ?? source.title ?? index}`}
            href={source.href}
            title={source.title}
            description={source.description}
            faviconUrl={source.faviconUrl}
          />
        ))}
      {hiddenCount > 0 ? (
        <button
          type='button'
          className={styles.sourcesMore}
          onClick={() => setExpanded(!isExpanded)}
        >
          {isExpanded
            ? CHAT_SOURCES_LESS_LABEL
            : `${CHAT_SOURCES_MORE_LABEL} ${hiddenCount}`}
        </button>
      ) : null}
    </div>
  );
}
