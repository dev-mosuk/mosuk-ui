import { ChatComposerSuggestionsProps } from '@/components/Chat/components/composer-suggestions/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatComposerSuggestions({
  className,
  children,
  ...rest
}: ChatComposerSuggestionsProps) {
  return (
    <div
      {...rest}
      role='list'
      className={classNames(styles.suggestions, className)}
    >
      {children}
    </div>
  );
}
