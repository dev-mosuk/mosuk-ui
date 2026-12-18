'use client';

import { CHAT_TOOL_LABEL_INPUT } from '@/components/Chat/constants/Chat.constant';
import { useChatTool } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import { formatToolValue } from '@/components/Chat/utilities/format-tool-value';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatToolArgsProps extends HTMLAttributes<HTMLDivElement> {
  label?: ReactNode;
}
export function ChatToolArgs({
  label = CHAT_TOOL_LABEL_INPUT,
  className,
  children,
  ...rest
}: ChatToolArgsProps) {
  const { input, argsText } = useChatTool();
  const text = children ?? argsText ?? formatToolValue(input);

  if (text == null || text === '') {
    return null;
  }

  return (
    <div {...rest} className={classNames(styles.toolBlock, className)}>
      <div className={styles.toolBlockLabel}>{label}</div>
      <pre>{text}</pre>
    </div>
  );
}
