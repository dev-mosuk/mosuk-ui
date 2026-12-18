'use client';

import { useChatModel } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatComposerModelDetailProps = HTMLAttributes<HTMLDivElement>;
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
