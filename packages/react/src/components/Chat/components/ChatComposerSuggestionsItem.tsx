'use client';

import { useChat } from '@/components/Chat/hooks/useChat.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ChatComposerSuggestionsItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'disabled'
> {
  prompt?: string;
  isDisabled?: boolean;
  children?: ReactNode;
}
export function ChatComposerSuggestionsItem({
  prompt,
  isDisabled: isDisabledProp,
  className,
  children,
  onClick,
  ...rest
}: ChatComposerSuggestionsItemProps) {
  const { setValue, focus, isDisabled } = useChat();

  return (
    <button
      {...rest}
      type='button'
      role='listitem'
      disabled={isDisabledProp ?? isDisabled}
      onClick={(event) => {
        onClick?.(event);

        if (event.defaultPrevented) {
          return;
        }

        if (prompt) {
          setValue([{ type: 'text', text: prompt }]);
          requestAnimationFrame(() => {
            focus();
          });
        }
      }}
      className={classNames(styles.suggestion, className)}
    >
      {children ?? prompt}
    </button>
  );
}
