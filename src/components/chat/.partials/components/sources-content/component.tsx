'use client';

import { ChatSourcesContentProps } from '@/components/chat/.partials/components/sources-content/component.interface';
import { useChatSources } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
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
