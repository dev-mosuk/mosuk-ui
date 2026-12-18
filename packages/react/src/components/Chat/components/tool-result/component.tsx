'use client';

import { ChatToolResultProps } from '@/components/Chat/components/tool-result/component.interface';
import { ChatToolState } from '@/components/Chat/components/tool/component.enums';
import { CHAT_TOOL_LABEL_RESULT } from '@/components/Chat/constants/component.constants';
import { useChatTool } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import { formatToolValue } from '@/components/Chat/utilities/format-tool-value';
import classNames from 'classnames';
import React from 'react';

export function ChatToolResult({
  label = CHAT_TOOL_LABEL_RESULT,
  className,
  children,
  ...rest
}: ChatToolResultProps) {
  const { output, state } = useChatTool();

  if (children == null && state !== ChatToolState.OutputAvailable) {
    return null;
  }

  const text = children ?? formatToolValue(output);

  if (text == null || text === '') {
    return null;
  }

  return (
    <div {...rest} className={classNames(styles.toolBlock, className)}>
      <div className={styles.toolBlockLabel}>{label}</div>
      <pre>{typeof text === 'string' ? text : text}</pre>
    </div>
  );
}
