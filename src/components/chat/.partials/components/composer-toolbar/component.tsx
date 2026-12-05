'use client';

import { ChatComposerToolbarProps } from '@/components/chat/.partials/components/composer-toolbar/component.interface';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React, { useLayoutEffect, useRef } from 'react';

const TOOLBAR_SIZE_PROPERTY = '--chat-composer-toolbar-size';

export function ChatComposerToolbar({
  className,
  children,
  ...rest
}: ChatComposerToolbarProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const form = element.closest('form');

    if (!form) {
      return;
    }

    const publish = () => {
      form.style.setProperty(
        TOOLBAR_SIZE_PROPERTY,
        `${Math.ceil(element.getBoundingClientRect().height)}px`,
      );
    };

    publish();

    const observer = new ResizeObserver(publish);
    observer.observe(element);

    return () => {
      observer.disconnect();
      form.style.removeProperty(TOOLBAR_SIZE_PROPERTY);
    };
  }, [children]);

  return (
    <div
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-chat-composer-toolbar',
        styles.toolbar,
        className,
      )}
    >
      {children}
    </div>
  );
}
