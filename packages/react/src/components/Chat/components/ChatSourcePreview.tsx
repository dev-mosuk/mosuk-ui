'use client';

import { useChatSource } from '@/components/Chat/contexts/ChatSource.context';
import styles from '@/components/Chat/styles/styles.module.css';
import { sourceDomain } from '@/components/Chat/utilities/source-label';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatSourcePreviewProps = HTMLAttributes<HTMLDivElement>;
export function ChatSourcePreview({
  className,
  children,
  ...rest
}: ChatSourcePreviewProps) {
  const { href, title, description } = useChatSource();
  const domain = sourceDomain(href);

  return (
    <div {...rest} className={classNames(styles.sourceCard, className)}>
      {children ?? (
        <>
          {title ? <div className={styles.sourceCardTitle}>{title}</div> : null}
          {description ? (
            <div className={styles.sourceCardDescription}>{description}</div>
          ) : null}
          {domain ? (
            <div className={styles.sourceCardDomain}>{domain}</div>
          ) : null}
        </>
      )}
    </div>
  );
}
