import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatComposerSuggestionsProps = HTMLAttributes<HTMLDivElement>;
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
