'use client';

import type { ChatComposerEditorApi } from '@/components/chat/.partials/components/composer/component.interface';
import { ChatComposerProps } from '@/components/chat/.partials/components/composer/component.interface';
import {
  CHAT_COMPOSER_DEFAULT_IS_DISABLED,
  CHAT_COMPOSER_DEFAULT_VALUE,
} from '@/components/chat/.partials/constants/component.constants';
import { ChatProvider } from '@/components/chat/.partials/providers/provider';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { chatComposerCanSubmit } from '@/components/chat/.partials/utilities/composer-document';
import classNames from 'classnames';
import React, { useCallback, useRef, useState } from 'react';

export function ChatComposer({
  value: controlledValue,
  defaultValue = CHAT_COMPOSER_DEFAULT_VALUE,
  onValueChange,
  onSubmit,
  renderChip,
  isDisabled = CHAT_COMPOSER_DEFAULT_IS_DISABLED,
  children,
  ...rest
}: ChatComposerProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const editorApiRef = useRef<ChatComposerEditorApi | null>(null);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;

  const setValue = useCallback(
    (next: typeof value) => {
      if (!isControlled) {
        setUncontrolledValue(next);
      }

      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  const canSubmit = chatComposerCanSubmit(value) && !isDisabled;

  const registerEditor = useCallback((api: ChatComposerEditorApi | null) => {
    editorApiRef.current = api;
  }, []);

  const insertChip = useCallback(
    (chip: Parameters<ChatComposerEditorApi['insertChip']>[0]) => {
      editorApiRef.current?.insertChip(chip);
    },
    [],
  );

  const removeChip = useCallback((id: string) => {
    editorApiRef.current?.removeChip(id);
  }, []);

  const submit = useCallback(() => {
    const next = editorApiRef.current?.getDocument() ?? value;

    if (!chatComposerCanSubmit(next) || isDisabled) {
      return;
    }

    onSubmit?.(next);

    if (!isControlled) {
      setUncontrolledValue(CHAT_COMPOSER_DEFAULT_VALUE);
      editorApiRef.current?.clear();
    }
  }, [isDisabled, isControlled, onSubmit, value]);

  return (
    <ChatProvider
      value={value}
      setValue={setValue}
      submit={submit}
      insertChip={insertChip}
      removeChip={removeChip}
      registerEditor={registerEditor}
      renderChip={renderChip}
      isDisabled={isDisabled}
      canSubmit={canSubmit}
    >
      <form
        {...rest}
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className={classNames(
          'mosuk-chat-composer',
          'group/chat-composer',
          styles.composer,
          rest?.className,
        )}
      >
        {children}
      </form>
    </ChatProvider>
  );
}
