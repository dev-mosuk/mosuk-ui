import { ChatComposerModelGroupProps } from '@/components/Chat/components/composer-model-group/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
