'use client';

import { useChatToolGroup } from '@/components/Chat/contexts/ChatToolGroup.context';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatToolGroupContentProps = HTMLAttributes<HTMLDivElement>;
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
