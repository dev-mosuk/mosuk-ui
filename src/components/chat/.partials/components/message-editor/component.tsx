'use client';

import { ChatMessageEditorProps } from '@/components/chat/.partials/components/message-editor/component.interface';
import {
  CHAT_EDITOR_CANCEL_LABEL,
  CHAT_EDITOR_SAVE_LABEL,
} from '@/components/chat/.partials/constants/component.constants';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatMessageEditor({
  value,
  onValueChange,
  onSubmit,
  onCancel,
  className,
  ...rest
}: ChatMessageEditorProps) {
  return (
    <form
      {...rest}
      className={classNames(styles.editor, className)}
      onSubmit={(event) => {
        event.preventDefault();

        const next = value.trim();

        if (!next) {
          return;
        }

        onSubmit?.(next);
      }}
    >
      <textarea
        value={value}
        rows={3}
        aria-label={CHAT_EDITOR_SAVE_LABEL}
        onChange={(event) => onValueChange?.(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }

          if (event.key === 'Escape') {
            event.preventDefault();
            onCancel?.();
          }
        }}
      />
      <div className={styles.editorActions}>
        <button type='button' onClick={() => onCancel?.()}>
          {CHAT_EDITOR_CANCEL_LABEL}
        </button>
        <button type='submit'>{CHAT_EDITOR_SAVE_LABEL}</button>
      </div>
    </form>
  );
}
