'use client';

import { ChatComposerInput } from '@/components/chat/.partials/components/composer-input/component';
import { ChatComposerSuggestions } from '@/components/chat/.partials/components/composer-suggestions/component';
import type { ChatComposerEditorApi } from '@/components/chat/.partials/components/composer/component.interface';
import { ChatComposerProps } from '@/components/chat/.partials/components/composer/component.interface';
import {
  CHAT_COMPOSER_DEFAULT_IS_DISABLED,
  CHAT_COMPOSER_DEFAULT_IS_PENDING,
  CHAT_COMPOSER_DEFAULT_VALUE,
} from '@/components/chat/.partials/constants/component.constants';
import { ChatProvider } from '@/components/chat/.partials/providers/provider';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { chatComposerCanSubmit } from '@/components/chat/.partials/utilities/composer-document';
import classNames from 'classnames';
import React, {
  Children,
  isValidElement,
  useCallback,
  useRef,
  useState,
  type ReactNode,
} from 'react';

function isComposerPart(child: ReactNode, type: unknown): boolean {
  return isValidElement(child) && child.type === type;
}

export function ChatComposer({
  value: controlledValue,
  defaultValue = CHAT_COMPOSER_DEFAULT_VALUE,
  onValueChange,
  onSubmit,
  onStop,
  renderChip,
  isDisabled = CHAT_COMPOSER_DEFAULT_IS_DISABLED,
  isPending = CHAT_COMPOSER_DEFAULT_IS_PENDING,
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
    if (isPending) {
      onStop?.();

      return;
    }

    const next = editorApiRef.current?.getDocument() ?? value;

    if (!chatComposerCanSubmit(next) || isDisabled) {
      return;
    }

    onSubmit?.(next);

    if (!isControlled) {
      setUncontrolledValue(CHAT_COMPOSER_DEFAULT_VALUE);
      editorApiRef.current?.clear();
    }
  }, [isDisabled, isControlled, isPending, onStop, onSubmit, value]);

  const stop = useCallback(() => {
    onStop?.();
  }, [onStop]);

  const focus = useCallback(() => {
    editorApiRef.current?.focus();
  }, []);

  const childList = Children.toArray(children);
  const suggestions = childList.filter((child) =>
    isComposerPart(child, ChatComposerSuggestions),
  );
  const inputs = childList.filter((child) =>
    isComposerPart(child, ChatComposerInput),
  );
  const restChildren = childList.filter(
    (child) =>
      !isComposerPart(child, ChatComposerSuggestions) &&
      !isComposerPart(child, ChatComposerInput),
  );
  const hasSuggestions = suggestions.length > 0;
  const hasToolbar = restChildren.length > 0;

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
      isPending={isPending}
      canSubmit={canSubmit}
      stop={stop}
      focus={focus}
    >
      <form
        {...rest}
        data-suggestions={hasSuggestions ? 'true' : 'false'}
        data-toolbar={hasToolbar ? 'true' : 'false'}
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
        {suggestions}
        {inputs}
        {hasToolbar ? (
          <div className={styles.toolbar}>{restChildren}</div>
        ) : null}
      </form>
    </ChatProvider>
  );
}
