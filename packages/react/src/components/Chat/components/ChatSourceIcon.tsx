'use client';

import { useChatSource } from '@/components/Chat/contexts/ChatSource.context';
import styles from '@/components/Chat/styles/styles.module.css';
import {
  sourceDomain,
  sourceMark,
} from '@/components/Chat/utilities/source-label';
import classNames from 'classnames';
import React, { useState } from 'react';
import type { HTMLAttributes } from 'react';

export type ChatSourceIconProps = HTMLAttributes<HTMLSpanElement>;
export function ChatSourceIcon({
  className,
  children,
  ...rest
}: ChatSourceIconProps) {
  const { href, title, faviconUrl } = useChatSource();
  const [failed, setFailed] = useState(false);
  const mark = sourceMark(title, sourceDomain(href));

  return (
    <span {...rest} className={classNames(styles.sourceIcon, className)}>
      {children ??
        (faviconUrl && !failed ? (
          <img src={faviconUrl} alt='' onError={() => setFailed(true)} />
        ) : (
          mark
        ))}
    </span>
  );
}
