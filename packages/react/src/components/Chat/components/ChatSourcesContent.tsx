'use client';

import { useChatSources } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatSourcesContentProps = HTMLAttributes<HTMLDivElement>;
export function ChatSourcesContent({
  className,
  children,
  ...rest
}: ChatSourcesContentProps) {
  const { isOpen, contentId } = useChatSources();

  return (
    <div
      {...rest}
      id={contentId}
      hidden={!isOpen}
      className={classNames(styles.sourcesContent, className)}
    >
      {children}
    </div>
  );
}
