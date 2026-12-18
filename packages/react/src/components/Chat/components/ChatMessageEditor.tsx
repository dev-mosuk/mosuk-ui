'use client';

import {
  CHAT_EDITOR_CANCEL_LABEL,
  CHAT_EDITOR_SAVE_LABEL,
} from '@/components/Chat/constants/Chat.constant';
import styles from '@/components/Chat/styles/styles.module.css';
import { Button } from '@/components/Button';
import { Textarea } from '@/components/Textarea';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export interface ChatMessageEditorProps extends Omit<
  HTMLAttributes<HTMLFormElement>,
  'onSubmit'
> {
  value: string;
  onValueChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  onCancel?: () => void;
}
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
      <Textarea
        value={value}
        isAutoSize
        minRows={1}
        variant={Textarea.ENUMS.Variant.Secondary}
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
        <Button
          type='button'
          variant={Button.ENUMS.Variant.Secondary}
          size={6}
          onClick={() => onCancel?.()}
        >
          {CHAT_EDITOR_CANCEL_LABEL}
        </Button>
        <Button type='submit' size={6} variant={Button.ENUMS.Variant.Primary}>
          {CHAT_EDITOR_SAVE_LABEL}
        </Button>
      </div>
    </form>
  );
}
