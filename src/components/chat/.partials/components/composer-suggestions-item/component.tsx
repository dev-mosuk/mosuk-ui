'use client';

import { ChatComposerSuggestionsItemProps } from '@/components/chat/.partials/components/composer-suggestions-item/component.interface';
import { useChat } from '@/components/chat/.partials/hooks/hook';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
