'use client';

import { useChatSource } from '@/components/Chat/contexts/ChatSource.context';
import styles from '@/components/Chat/styles/styles.module.css';
import { sourceDomain } from '@/components/Chat/utilities/source-label';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatSourceTitleProps = HTMLAttributes<HTMLSpanElement>;
export function ChatSourceTitle({
  className,
  children,
  ...rest
}: ChatSourceTitleProps) {
  const { href, title } = useChatSource();

  return (
    <span {...rest} className={classNames(styles.sourceTitle, className)}>
      {children ?? title ?? sourceDomain(href)}
    </span>
  );
}
