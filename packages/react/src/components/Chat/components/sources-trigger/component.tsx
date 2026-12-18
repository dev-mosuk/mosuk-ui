'use client';

import { Button } from '@/components/Button';
import { ChatSourcesTriggerProps } from '@/components/Chat/components/sources-trigger/component.interface';
import { CHAT_SOURCES_LABEL } from '@/components/Chat/constants/component.constants';
import { useChatSources } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import {
  sourceDomain,
  sourceMark,
} from '@/components/Chat/utilities/source-label';
import classNames from 'classnames';
import React, { useState } from 'react';

export function ChatSourcesTrigger({
  className,
  children,
  onClick,
  ...rest
}: ChatSourcesTriggerProps) {
  const { sources, isOpen, setOpen, contentId } = useChatSources();
  const marks = sources.slice(0, 3);

  return (
    <Button
      {...rest}
      type='button'
      size={6}
      variant={Button.ENUMS.Variant.Secondary}
      aria-expanded={isOpen}
      aria-controls={contentId}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          setOpen(!isOpen);
        }
      }}
      className={classNames(styles.sourcesTrigger, className)}
    >
      {children ?? (
        <>
          <span className={styles.sourceStack}>
            {marks.map((source, index) => (
              <SourceMark
                key={`${source.href ?? source.title ?? index}`}
                source={source}
              />
            ))}
          </span>
          <span>{CHAT_SOURCES_LABEL}</span>
          <span className={styles.sourcesCount}>{sources.length}</span>
        </>
      )}
    </Button>
  );
}

function SourceMark({
  source,
}: {
  source: { href?: string; title?: string; faviconUrl?: string };
}) {
  const [failed, setFailed] = useState(false);

  if (source.faviconUrl && !failed) {
    return (
      <img src={source.faviconUrl} alt='' onError={() => setFailed(true)} />
    );
  }

  return <span>{sourceMark(source.title, sourceDomain(source.href))}</span>;
}
