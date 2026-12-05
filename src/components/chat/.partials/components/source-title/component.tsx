'use client';

import { ChatSourceTitleProps } from '@/components/chat/.partials/components/source-title/component.interface';
import { useChatSource } from '@/components/chat/.partials/contexts/source-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { sourceDomain } from '@/components/chat/.partials/utilities/source-label';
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
