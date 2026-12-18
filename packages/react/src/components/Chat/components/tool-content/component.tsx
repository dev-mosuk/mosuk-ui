'use client';

import { ChatToolContentProps } from '@/components/Chat/components/tool-content/component.interface';
import { useChatTool } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
