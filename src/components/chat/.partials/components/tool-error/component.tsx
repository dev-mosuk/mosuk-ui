'use client';

import { ChatToolErrorProps } from '@/components/chat/.partials/components/tool-error/component.interface';
import { useChatTool } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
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
