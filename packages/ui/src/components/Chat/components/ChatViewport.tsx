'use client';

import { ChatViewportScrollButton } from '@/components/Chat/components/ChatViewportScrollButton';
import {
  CHAT_VIEWPORT_DEFAULT_HAS_MORE,
  CHAT_VIEWPORT_DEFAULT_IS_LOADING,
} from '@/components/Chat/constants/Chat.constant';
import { ChatViewportContext } from '@/components/Chat/contexts/ChatViewport.context';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { HTMLAttributes } from 'react';

export interface ChatViewportProps extends HTMLAttributes<HTMLDivElement> {
  onLoadMore?: () => void | Promise<void>;
  hasMore?: boolean;
  isLoading?: boolean;
}
const BOTTOM_THRESHOLD = 80;
const TOP_THRESHOLD = 64;

function isScrollButton(child: ReactNode): boolean {
  return isValidElement(child) && child.type === ChatViewportScrollButton;
}

export function ChatViewport({
  onLoadMore,
  hasMore = CHAT_VIEWPORT_DEFAULT_HAS_MORE,
  isLoading = CHAT_VIEWPORT_DEFAULT_IS_LOADING,
  children,
  onScroll,
  className,
  tabIndex,
  'aria-label': ariaLabel,
  ...rest
}: ChatViewportProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollHeightRef = useRef(0);
  const isAtBottomRef = useRef(true);
  const loadMoreLockRef = useRef(false);
  const [isAtBottom, setIsAtBottom] = useState(true);

  const commitAtBottom = useCallback((next: boolean) => {
    isAtBottomRef.current = next;
    setIsAtBottom((current) => (current === next ? current : next));
  }, []);

  const measureAtBottom = useCallback(() => {
    const element = scrollRef.current;

    if (!element) {
      return true;
    }

    const distance =
      element.scrollHeight - element.scrollTop - element.clientHeight;

    return distance <= BOTTOM_THRESHOLD;
  }, []);

  const syncScrollHeight = useCallback(() => {
    const element = scrollRef.current;

    if (!element) {
      return;
    }

    const previousHeight = scrollHeightRef.current;
    const nextHeight = element.scrollHeight;

    if (
      previousHeight &&
      nextHeight > previousHeight &&
      !isAtBottomRef.current
    ) {
      element.scrollTop += nextHeight - previousHeight;
    } else if (isAtBottomRef.current) {
      element.scrollTop = nextHeight;
    }

    scrollHeightRef.current = nextHeight;
    commitAtBottom(isAtBottomRef.current);
  }, [commitAtBottom]);

  useLayoutEffect(() => {
    const element = scrollRef.current;

    if (!element) {
      return;
    }

    element.scrollTop = element.scrollHeight;
    scrollHeightRef.current = element.scrollHeight;
    commitAtBottom(true);
  }, [commitAtBottom]);

  useLayoutEffect(() => {
    syncScrollHeight();
  }, [children, isLoading, syncScrollHeight]);

  useEffect(() => {
    const element = scrollRef.current;

    if (!element || typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(() => {
      syncScrollHeight();
    });

    for (const child of Array.from(element.children)) {
      observer.observe(child);
    }

    return () => {
      observer.disconnect();
    };
  }, [children, syncScrollHeight]);

  useEffect(() => {
    if (!isLoading) {
      loadMoreLockRef.current = false;
    }
  }, [isLoading]);

  const handleScroll = useCallback(
    (event: React.UIEvent<HTMLDivElement>) => {
      onScroll?.(event);

      const element = scrollRef.current;

      if (!element) {
        return;
      }

      commitAtBottom(measureAtBottom());

      if (
        element.scrollTop <= TOP_THRESHOLD &&
        hasMore &&
        !isLoading &&
        !loadMoreLockRef.current &&
        onLoadMore
      ) {
        loadMoreLockRef.current = true;
        void onLoadMore();
      }
    },
    [commitAtBottom, hasMore, isLoading, measureAtBottom, onLoadMore, onScroll],
  );

  const scrollToBottom = useCallback(() => {
    const element = scrollRef.current;

    if (!element) {
      return;
    }

    element.scrollTop = element.scrollHeight;
    scrollHeightRef.current = element.scrollHeight;
    commitAtBottom(true);
  }, [commitAtBottom]);

  const viewportContext = useMemo(
    () => ({
      isAtBottom,
      scrollToBottom,
    }),
    [isAtBottom, scrollToBottom],
  );

  const childList = Children.toArray(children);
  const scrollButtons = childList.filter(isScrollButton);
  const content = childList.filter((child) => !isScrollButton(child));

  return (
    <ChatViewportContext.Provider value={viewportContext}>
      <div className={classNames('mosuk-chat-viewport-frame', styles.frame)}>
        <div
          {...rest}
          ref={scrollRef}
          tabIndex={tabIndex ?? 0}
          aria-label={ariaLabel ?? 'Conversation'}
          onScroll={handleScroll}
          className={classNames(
            'mosuk-chat-viewport',
            'group/chat-viewport',
            styles.viewport,
            className,
          )}
        >
          {content}
        </div>
        {scrollButtons}
      </div>
    </ChatViewportContext.Provider>
  );
}
