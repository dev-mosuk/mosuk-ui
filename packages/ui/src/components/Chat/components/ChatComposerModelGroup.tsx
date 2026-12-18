import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export interface ChatComposerModelGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title'
> {
  title?: ReactNode;
}
export function ChatComposerModelGroup({
  title,
  className,
  children,
  ...rest
}: ChatComposerModelGroupProps) {
  return (
    <div {...rest} className={classNames(styles.modelGroup, className)}>
      {title ? <div className={styles.modelGroupTitle}>{title}</div> : null}
      {children}
    </div>
  );
}
