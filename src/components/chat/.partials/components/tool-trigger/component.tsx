'use client';

import { ChatToolTriggerProps } from '@/components/chat/.partials/components/tool-trigger/component.interface';
import { ChatToolState } from '@/components/chat/.partials/components/tool/component.enums';
import { useChatTool } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import { Check, ChevronRight, CircleAlert, LoaderCircle } from 'lucide-react';
import React from 'react';

export function ChatToolTrigger({
  className,
  children,
  onClick,
  ...rest
}: ChatToolTriggerProps) {
  const { name, state, isOpen, setOpen, contentId } = useChatTool();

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
          <span className={styles.toolMark} aria-hidden>
            {state === ChatToolState.OutputAvailable ? (
              <Check strokeWidth={1.75} />
            ) : null}
            {state === ChatToolState.OutputError ? (
              <CircleAlert strokeWidth={1.75} />
            ) : null}
            {state === ChatToolState.InputStreaming ||
            state === ChatToolState.InputAvailable ? (
              <LoaderCircle className={styles.spin} strokeWidth={1.75} />
            ) : null}
            {state === ChatToolState.RequiresAction ? (
              <CircleAlert strokeWidth={1.75} />
            ) : null}
          </span>
          <span className={styles.toolName}>{name}</span>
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
