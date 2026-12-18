'use client';

import { useChatSource } from '@/components/Chat/contexts/ChatSource.context';
import styles from '@/components/Chat/styles/styles.module.css';
import { Tooltip } from '@/components/Tooltip';
import classNames from 'classnames';
import React from 'react';
import type { AnchorHTMLAttributes } from 'react';

export type ChatSourceTriggerProps = AnchorHTMLAttributes<HTMLAnchorElement>;
export function ChatSourceTrigger({
  className,
  children,
  href: hrefProp,
  ...rest
}: ChatSourceTriggerProps) {
  const { href: hrefContext, isPreview } = useChatSource();
  const href = hrefProp ?? hrefContext;
  const classes = classNames(styles.sourceTrigger, className);

  if (isPreview) {
    return (
      <Tooltip.Open
        {...rest}
        as={href ? 'a' : 'span'}
        href={href}
        className={classes}
      >
        {children}
      </Tooltip.Open>
    );
  }

  if (href) {
    return (
      <a {...rest} href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <span {...rest} className={classes}>
      {children}
    </span>
  );
}
