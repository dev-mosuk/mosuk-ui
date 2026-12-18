'use client';

import { useChatTool } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatToolContentProps = HTMLAttributes<HTMLDivElement>;
export function ChatToolContent({
  className,
  children,
  ...rest
}: ChatToolContentProps) {
  const { isOpen, contentId } = useChatTool();

  return (
    <div
      {...rest}
      id={contentId}
      hidden={!isOpen}
      className={classNames(styles.toolContent, className)}
    >
      {children}
    </div>
  );
}
