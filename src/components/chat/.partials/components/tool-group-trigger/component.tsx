'use client';

import { ChatToolGroupTriggerProps } from '@/components/chat/.partials/components/tool-group-trigger/component.interface';
import { CHAT_TOOL_GROUP_LABEL } from '@/components/chat/.partials/constants/component.constants';
import { useChatToolGroup } from '@/components/chat/.partials/contexts/tool-group-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import React from 'react';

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
