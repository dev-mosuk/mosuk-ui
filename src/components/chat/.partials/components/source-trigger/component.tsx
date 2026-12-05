'use client';

import { ChatSourceTriggerProps } from '@/components/chat/.partials/components/source-trigger/component.interface';
import { useChatSource } from '@/components/chat/.partials/contexts/source-context';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { Tooltip } from '@/components/tooltip';
import classNames from 'classnames';
import React from 'react';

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
