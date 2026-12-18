'use client';

import { ChatSourceTitleProps } from '@/components/Chat/components/source-title/component.interface';
import { useChatSource } from '@/components/Chat/contexts/source-context';
import styles from '@/components/Chat/styles/styles.module.css';
import { sourceDomain } from '@/components/Chat/utilities/source-label';
import classNames from 'classnames';
import React from 'react';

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
