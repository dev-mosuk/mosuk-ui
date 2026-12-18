'use client';

import { ChatComposerModelDetailProps } from '@/components/Chat/components/composer-model-detail/component.interface';
import { useChatModel } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatComposerModelDetail({
  className,
  children,
  ...rest
}: ChatComposerModelDetailProps) {
  const { selected } = useChatModel();

  if (!selected) {
    return null;
  }

  return (
    <div {...rest} className={classNames(styles.modelDetail, className)}>
      {children ?? (
        <>
          <div className={styles.modelDetailName}>{selected.name}</div>
          {selected.provider ? (
            <div className={styles.modelDetailProvider}>
              {selected.provider}
            </div>
          ) : null}
          {selected.description ? (
            <div className={styles.modelDetailDescription}>
              {selected.description}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
