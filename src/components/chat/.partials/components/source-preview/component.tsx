'use client';

import { ChatSourcePreviewProps } from '@/components/chat/.partials/components/source-preview/component.interface';
import { useChatSource } from '@/components/chat/.partials/contexts/source-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { sourceDomain } from '@/components/chat/.partials/utilities/source-label';
import classNames from 'classnames';
import React from 'react';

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
