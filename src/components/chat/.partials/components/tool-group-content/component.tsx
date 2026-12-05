'use client';

import { ChatToolGroupContentProps } from '@/components/chat/.partials/components/tool-group-content/component.interface';
import { useChatToolGroup } from '@/components/chat/.partials/contexts/tool-group-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatToolGroupContent({
  className,
  children,
  ...rest
}: ChatToolGroupContentProps) {
  const { isOpen, contentId } = useChatToolGroup();

  return (
    <div
      {...rest}
      id={contentId}
      hidden={!isOpen}
      className={classNames(styles.toolGroupContent, className)}
    >
      {children}
    </div>
  );
}
