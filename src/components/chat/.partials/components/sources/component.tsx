'use client';

import { ChatSourcesContent } from '@/components/chat/.partials/components/sources-content/component';
import { ChatSourcesList } from '@/components/chat/.partials/components/sources-list/component';
import { ChatSourcesTrigger } from '@/components/chat/.partials/components/sources-trigger/component';
import { ChatSourcesProps } from '@/components/chat/.partials/components/sources/component.interface';
import { CHAT_SOURCES_DEFAULT_MAX_VISIBLE } from '@/components/chat/.partials/constants/component.constants';
import { ChatSourcesContext } from '@/components/chat/.partials/contexts/sources-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useId, useState } from 'react';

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
