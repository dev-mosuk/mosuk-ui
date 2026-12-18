'use client';

import { ChatSourceIconProps } from '@/components/Chat/components/source-icon/component.interface';
import { useChatSource } from '@/components/Chat/contexts/source-context';
import styles from '@/components/Chat/styles/styles.module.css';
import {
  sourceDomain,
  sourceMark,
} from '@/components/Chat/utilities/source-label';
import classNames from 'classnames';
import React, { useState } from 'react';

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
