'use client';

import { useChatTool } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatToolErrorProps = HTMLAttributes<HTMLDivElement>;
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
