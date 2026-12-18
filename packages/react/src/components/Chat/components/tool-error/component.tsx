'use client';

import { ChatToolErrorProps } from '@/components/Chat/components/tool-error/component.interface';
import { useChatTool } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatToolError({
  className,
  children,
  ...rest
}: ChatToolErrorProps) {
  const { errorText, state } = useChatTool();
  const text = children ?? errorText;

  if (text == null || text === '') {
    return null;
  }

  return (
    <div
      {...rest}
      data-state={state}
      className={classNames(styles.toolError, className)}
    >
      {text}
    </div>
  );
}
