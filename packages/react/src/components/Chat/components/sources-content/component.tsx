'use client';

import { ChatSourcesContentProps } from '@/components/Chat/components/sources-content/component.interface';
import { useChatSources } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
