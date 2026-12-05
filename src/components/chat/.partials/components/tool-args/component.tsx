'use client';

import { ChatToolArgsProps } from '@/components/chat/.partials/components/tool-args/component.interface';
import { CHAT_TOOL_LABEL_INPUT } from '@/components/chat/.partials/constants/component.constants';
import { useChatTool } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { formatToolValue } from '@/components/chat/.partials/utilities/format-tool-value';
import classNames from 'classnames';
import React from 'react';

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
