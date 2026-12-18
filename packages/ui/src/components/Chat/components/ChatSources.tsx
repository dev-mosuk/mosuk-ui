'use client';

import { ChatSourcesContent } from '@/components/Chat/components/ChatSourcesContent';
import { ChatSourcesList } from '@/components/Chat/components/ChatSourcesList';
import { ChatSourcesTrigger } from '@/components/Chat/components/ChatSourcesTrigger';
import { CHAT_SOURCES_DEFAULT_MAX_VISIBLE } from '@/components/Chat/constants/Chat.constant';
import { ChatSourcesContext } from '@/components/Chat/contexts/ChatSources.context';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useId, useState } from 'react';
import type { ChatSourceItem } from '@/components/Chat/components/ChatSource';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatSourcesProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  sources: ChatSourceItem[];
  maxVisible?: number;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  children?: ReactNode;
}
export function ChatSources({
  sources,
  maxVisible = CHAT_SOURCES_DEFAULT_MAX_VISIBLE,
  isOpen: isOpenProp,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: ChatSourcesProps) {
  const contentId = useId();
  const isControlled = isOpenProp !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [isExpanded, setExpanded] = useState(false);
  const isOpen = isControlled ? isOpenProp : uncontrolledOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }

      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  return (
    <ChatSourcesContext.Provider
      value={{
        sources,
        isOpen,
        setOpen,
        maxVisible,
        isExpanded,
        setExpanded,
        contentId,
      }}
    >
      <div
        {...rest}
        data-open={isOpen ? 'true' : 'false'}
        className={classNames('mosuk-chat-sources', styles.sources, className)}
      >
        {children ?? (
          <>
            <ChatSourcesTrigger />
            <ChatSourcesContent>
              <ChatSourcesList />
            </ChatSourcesContent>
          </>
        )}
      </div>
    </ChatSourcesContext.Provider>
  );
}
