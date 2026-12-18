'use client';

import { ChatComposerInput } from '@/components/Chat/components/ChatComposerInput';
import { ChatComposerSuggestions } from '@/components/Chat/components/ChatComposerSuggestions';
import { ChatComposerToolbar } from '@/components/Chat/components/ChatComposerToolbar';
import {
  CHAT_COMPOSER_DEFAULT_IS_DISABLED,
  CHAT_COMPOSER_DEFAULT_IS_PENDING,
  CHAT_COMPOSER_DEFAULT_VALUE,
} from '@/components/Chat/constants/Chat.constant';
import { ChatProvider } from '@/components/Chat/providers/Chat.provider';
import styles from '@/components/Chat/styles/styles.module.css';
import { chatComposerCanSubmit } from '@/components/Chat/utilities/chatComposerDocument.utility';
import classNames from 'classnames';
import React, {
  Children,
  isValidElement,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { FormHTMLAttributes } from 'react';

export type ChatComposerTextSegment = {
  type: 'text';
  text: string;
};

export type ChatComposerChipSegment = {
  type: 'chip';
  id: string;
  data?: unknown;
};

export type ChatComposerSegment =
  | ChatComposerTextSegment
  | ChatComposerChipSegment;

export type ChatComposerDocument = ChatComposerSegment[];

export type ChatComposerInsertChip = {
  id: string;
  data?: unknown;
  children?: ReactNode;
};

export type ChatComposerEditorApi = {
  insertChip: (chip: ChatComposerInsertChip) => void;
  removeChip: (id: string) => void;
  clear: () => void;
  focus: () => void;
  getDocument: () => ChatComposerDocument;
};

export interface ChatComposerProps extends Omit<
  FormHTMLAttributes<HTMLFormElement>,
  'onSubmit' | 'onChange' | 'defaultValue'
> {
  value?: ChatComposerDocument;
  defaultValue?: ChatComposerDocument;
  onValueChange?: (value: ChatComposerDocument) => void;
  onSubmit?: (value: ChatComposerDocument) => void;
  renderChip?: (segment: ChatComposerChipSegment) => ReactNode;
  isDisabled?: boolean;
  isPending?: boolean;
  onStop?: () => void;
  children?: ReactNode;
}
const COMPOSER_OFFSET_PROPERTY = '--chat-composer-offset';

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
  const formRef = useRef<HTMLFormElement>(null);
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
  const toolbars = childList.filter((child) =>
    isComposerPart(child, ChatComposerToolbar),
  );
  const restChildren = childList.filter(
    (child) =>
      !isComposerPart(child, ChatComposerSuggestions) &&
      !isComposerPart(child, ChatComposerInput) &&
      !isComposerPart(child, ChatComposerToolbar),
  );
  const hasSuggestions = suggestions.length > 0;
  const hasToolbar = toolbars.length > 0;

  useLayoutEffect(() => {
    const form = formRef.current;

    if (!form) {
      return;
    }

    const chat = form.closest('.mosuk-chat');

    if (!(chat instanceof HTMLElement)) {
      return;
    }

    const publish = () => {
      const offset = Math.ceil(
        chat.getBoundingClientRect().bottom - form.getBoundingClientRect().top,
      );

      chat.style.setProperty(
        COMPOSER_OFFSET_PROPERTY,
        `${Math.max(offset, 0)}px`,
      );
    };

    publish();

    const observer = new ResizeObserver(publish);
    observer.observe(form);

    return () => {
      observer.disconnect();
      chat.style.removeProperty(COMPOSER_OFFSET_PROPERTY);
    };
  }, []);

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
        ref={formRef}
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
        {toolbars}
        {restChildren}
      </form>
    </ChatProvider>
  );
}
