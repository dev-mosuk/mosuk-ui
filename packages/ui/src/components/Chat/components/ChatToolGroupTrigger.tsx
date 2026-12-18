'use client';

import { CHAT_TOOL_GROUP_LABEL } from '@/components/Chat/constants/Chat.constant';
import { useChatToolGroup } from '@/components/Chat/contexts/ChatToolGroup.context';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export type ChatToolGroupTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;
export function ChatToolGroupTrigger({
  className,
  children,
  onClick,
  ...rest
}: ChatToolGroupTriggerProps) {
  const { isOpen, setOpen, contentId, count } = useChatToolGroup();

  return (
    <button
      {...rest}
      type='button'
      aria-expanded={isOpen}
      aria-controls={contentId}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          setOpen(!isOpen);
        }
      }}
      className={classNames(styles.toolTrigger, className)}
    >
      {children ?? (
        <>
          <span className={styles.toolName}>
            {CHAT_TOOL_GROUP_LABEL}
            {count > 0 ? ` · ${count}` : ''}
          </span>
          <ChevronRight
            data-open={isOpen ? 'true' : 'false'}
            className={styles.chevron}
            strokeWidth={1.75}
            aria-hidden
          />
        </>
      )}
    </button>
  );
}
